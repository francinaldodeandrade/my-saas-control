import Card from "../../../components/ui/Card";

export default function LatestPurchaseOrders({
  orders = [],
}) {
  return (
    <Card title="Últimas Compras">
      <div className="space-y-3">
        {orders.map((order) => (
          <div key={order.id}>
            <strong>{order.code}</strong>

            <p>
              {order.supplier?.name}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}