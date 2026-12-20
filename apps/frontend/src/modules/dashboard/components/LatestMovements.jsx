import Card from "../../../components/ui/Card";

export default function LatestMovements({
  movements = [],
}) {
  return (
    <Card title="Últimas Movimentações">
      <div className="space-y-3">
        {movements.map((item) => (
          <div key={item.id}>
            <p>{item.product?.name}</p>

            <small>
              {item.type} | {item.quantity}
            </small>
          </div>
        ))}
      </div>
    </Card>
  );
}