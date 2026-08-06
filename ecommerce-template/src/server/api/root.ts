import { authRouter } from "./routers/auth";
import { usersRouter } from "./routers/users";
import { ordersRouter } from "./routers/orders";
import { createTRPCRouter } from "./trpc";

export const appRouter = createTRPCRouter({
  auth: authRouter,
  users: usersRouter,
  orders: ordersRouter,
});

export type AppRouter = typeof appRouter;
