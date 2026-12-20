export default function ReceivingSummary({
  order,
}) {
  return (
    <>
      <div className="crud-form-section">
        <div className="flex justify-between">
          <span className="font-semibold">
            Valor Recebido
          </span>

          <span className="text-xl font-bold">
            {Number(
              order.totalAmount
            ).toLocaleString(
              "pt-BR",
              {
                style:
                  "currency",
                currency:
                  "BRL",
              }
            )}
          </span>
        </div>
      </div>

      {order.notes && (
        <div className="crud-form-section">
          <div className="crud-form-title">
            Observações
          </div>

          <p>
            {order.notes}
          </p>
        </div>
      )}
    </>
  );
}