import Card from "../../../components/ui/Card";

export default function InventoryAlerts({
  items = [],
}) {
  return (
    <Card title="Alertas de Estoque">
      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="
              flex
              justify-between
              border-b
              pb-2
            "
          >
            <span>{item.name}</span>

            <span className="text-red-500">
              {item.quantity}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}