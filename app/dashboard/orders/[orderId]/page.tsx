import OrderDetailPage from "@/modules/dashboard/orders/order-detail-page";

export default async function OrderPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return <OrderDetailPage orderId={orderId} />;
}
