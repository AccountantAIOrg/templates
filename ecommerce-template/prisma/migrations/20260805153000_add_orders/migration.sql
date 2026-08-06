CREATE TYPE "OrderStatus" AS ENUM ('PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED');

CREATE TABLE "order" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "status" "OrderStatus" NOT NULL DEFAULT 'PROCESSING',
  "subtotalCents" INTEGER NOT NULL,
  "shippingCents" INTEGER NOT NULL,
  "totalCents" INTEGER NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "order_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "order_item" (
  "id" TEXT NOT NULL,
  "orderId" TEXT NOT NULL,
  "productId" INTEGER NOT NULL,
  "productName" TEXT NOT NULL,
  "productImage" TEXT NOT NULL,
  "unitPriceCents" INTEGER NOT NULL,
  "quantity" INTEGER NOT NULL,

  CONSTRAINT "order_item_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "order_userId_createdAt_idx" ON "order"("userId", "createdAt");
CREATE INDEX "order_item_orderId_idx" ON "order_item"("orderId");

ALTER TABLE "order"
  ADD CONSTRAINT "order_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "user"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "order_item"
  ADD CONSTRAINT "order_item_orderId_fkey"
  FOREIGN KEY ("orderId") REFERENCES "order"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;
