import { Suspense } from "react";
import { OrdersPage } from "@/components/store/orders-page";

export default function Page() {
  return <Suspense><OrdersPage /></Suspense>;
}
