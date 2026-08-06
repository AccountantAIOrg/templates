import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { products } from "@/lib/products";
import { createTRPCRouter, protectedProcedure } from "../trpc";

const createOrderInput = z.object({
  items: z.array(z.object({
    productId: z.number().int().positive(),
    quantity: z.number().int().min(1).max(99),
  })).min(1, "Your cart is empty."),
});

function toOrderDto(order: {
  id: string;
  status: "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  createdAt: Date;
  items: Array<{
    id: string;
    productId: number;
    productName: string;
    productImage: string;
    unitPriceCents: number;
    quantity: number;
  }>;
}) {
  return {
    ...order,
    createdAt: order.createdAt.toISOString(),
  };
}

export const ordersRouter = createTRPCRouter({
  list: protectedProcedure.query(async ({ ctx }) => {
    const prisma = await ctx.getPrisma();
    const orders = await prisma.order.findMany({
      where: { userId: ctx.session.user.id },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });

    return orders.map(toOrderDto);
  }),

  create: protectedProcedure
    .input(createOrderInput)
    .mutation(async ({ ctx, input }) => {
      const normalizedItems = input.items.map((line) => {
        const product = products.find((candidate) => candidate.id === line.productId);

        if (!product) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: `Product ${line.productId} is no longer available.`,
          });
        }

        return {
          productId: product.id,
          productName: product.name,
          productImage: product.image,
          unitPriceCents: Math.round(product.price * 100),
          quantity: line.quantity,
        };
      });
      const subtotalCents = normalizedItems.reduce(
        (sum, item) => sum + item.unitPriceCents * item.quantity,
        0
      );
      const shippingCents = 2000;
      const prisma = await ctx.getPrisma();
      const order = await prisma.order.create({
        data: {
          userId: ctx.session.user.id,
          subtotalCents,
          shippingCents,
          totalCents: subtotalCents + shippingCents,
          items: { create: normalizedItems },
        },
        include: { items: true },
      });

      return toOrderDto(order);
    }),
});
