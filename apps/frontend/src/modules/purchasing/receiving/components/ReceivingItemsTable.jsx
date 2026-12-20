import { useNavigate }
  from "react-router-dom";

import DataTable
  from "../../../../components/tables/DataTable";

import Button
  from "../../../../components/ui/Button";

import PurchaseStatusBadge
  from "../../purchase-orders/components/PurchaseStatusBadge";

export default function ReceivingTable({
  orders = [],
}) {
  const navigate =
    useNavigate();

  const columns = [
    {
      key: "code",
      title: "Pedido",
    },

    {
      key: "supplier",
      title:
        "Fornecedor",

      render: (row) =>
        row.supplier?.name ||
        "-",
    },

    {
      key: "issueDate",
      title: "Data",

      render: (row) =>
        new Date(
          row.issueDate
        ).toLocaleDateString(
          "pt-BR"
        ),
    },

    {
      key: "totalAmount",
      title: "Valor",

      render: (row) =>
        Number(
          row.totalAmount
        ).toLocaleString(
          "pt-BR",
          {
            style:
              "currency",
            currency:
              "BRL",
          }
        ),
    },

    {
      key: "status",
      title: "Status",

      render: (row) => (
        <PurchaseStatusBadge
          status={
            row.status
          }
        />
      ),
    },

    {
      key: "actions",
      title: "Ações",

      render: (row) => (
        <Button
          onClick={() =>
            navigate(
              `/purchasing/receiving/${row.id}`
            )
          }
        >
          Visualizar
        </Button>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={orders}
    />
  );
}