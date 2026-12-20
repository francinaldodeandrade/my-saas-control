import PurchaseStatusBadge
  from "../../purchase-orders/components/PurchaseStatusBadge";

export default function ReceivingHeader({
  order,
}) {
  return (
    <div className="crud-form-section">
      <div className="crud-form-title">
        Dados do Recebimento
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <strong>
            Pedido:
          </strong>{" "}
          {order.code}
        </div>

        <div>
          <strong>
            Status:
          </strong>{" "}
          <PurchaseStatusBadge
            status={
              order.status
            }
          />
        </div>

        <div>
          <strong>
            Fornecedor:
          </strong>{" "}
          {
            order.supplier?.name
          }
        </div>

        <div>
          <strong>
            Data:
          </strong>{" "}
          {new Date(
            order.issueDate
          ).toLocaleDateString(
            "pt-BR"
          )}
        </div>
      </div>
    </div>
  );
}