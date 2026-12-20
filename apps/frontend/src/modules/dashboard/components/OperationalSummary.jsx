import Card from "../../../components/ui/Card";

export default function OperationalSummary({
  summary,
}) {
  return (
    <Card title="Resumo Operacional">
      <div className="space-y-2">

        <p>
          Produtos:
          {summary.products}
        </p>

        <p>
          Clientes:
          {summary.customers}
        </p>

        <p>
          Fornecedores:
          {summary.suppliers}
        </p>

        <p>
          Depósitos:
          {summary.warehouses}
        </p>

      </div>
    </Card>
  );
}