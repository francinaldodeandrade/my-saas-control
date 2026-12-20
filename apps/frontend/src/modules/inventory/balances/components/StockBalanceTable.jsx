import DataTable
  from "../../../../components/tables/DataTable";

export default function StockBalanceTable({
  data = [],
}) {
  const columns = [
    {
      key: "product",
      title: "Produto",

      render: (row) =>
        row.product?.name || "-",
    },

    {
      key: "code",
      title: "Código",

      render: (row) =>
        row.product?.code || "-",
    },

    {
      key: "warehouse",
      title: "Depósito",

      render: (row) =>
        row.warehouse?.name || "-",
    },

    {
      key: "quantity",
      title: "Saldo",

      render: (row) =>
        Number(
          row.quantity || 0
        ).toLocaleString(
          "pt-BR"
        ),
    },

    {
      key: "reservedQuantity",
      title: "Reservado",

      render: (row) =>
        Number(
          row.reservedQuantity || 0
        ).toLocaleString(
          "pt-BR"
        ),
    },

    {
      key: "availableQuantity",
      title: "Disponível",

      render: (row) =>
        Number(
          row.availableQuantity || 0
        ).toLocaleString(
          "pt-BR"
        ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={data}
    />
  );
}
