// import DataTable from "../../../../components/tables/DataTable";

// export default function StockBalanceTable({
//   items,
// }) {
//   const columns = [
//     {
//       key: "code",
//       title: "Código",
//     },
//     {
//       key: "product",
//       title: "Produto",
//     },
//     {
//       key: "warehouse",
//       title: "Depósito",
//     },
//     {
//       key: "quantity",
//       title: "Saldo",
//     },
//   ];

//   return (
//     <DataTable
//       columns={columns}
//       data={items}
//     />
//   );
// }

import DataTable from "../../../../components/tables/DataTable";

export default function StockBalanceTable({
  data = [],
}) {
  const formatQuantity = (value) =>
    Number(value ?? 0).toLocaleString("pt-BR", {
      maximumFractionDigits: 3,
    });

  const columns = [
    {
      key: "code",
      title: "Código",
      render: (row) =>
        row.product?.code || row.productCode || "-",
    },
    {
      key: "product",
      title: "Produto",
      render: (row) =>
        row.product?.name || row.productName || "-",
    },
    {
      key: "warehouse",
      title: "Depósito",
      render: (row) =>
        row.warehouse?.name || row.warehouseName || "-",
    },
    {
      key: "quantity",
      title: "Saldo Atual",
      render: (row) => (
        <strong>
          {formatQuantity(row.quantity)}
        </strong>
      ),
    },
    {
      key: "reservedQuantity",
      title: "Reservado",
      render: (row) => (
        <span style={{ color: "#d97706" }}>
          {formatQuantity(row.reservedQuantity)}
        </span>
      ),
    },
    {
      key: "availableQuantity",
      title: "Disponível",
      render: (row) => {
        const available = Number(
          row.availableQuantity ??
          (Number(row.quantity ?? 0) -
            Number(row.reservedQuantity ?? 0))
        );

        return (
          <span
            style={{
              color: available > 0 ? "#16a34a" : "#dc2626",
              fontWeight: 600,
            }}
          >
            {formatQuantity(available)}
          </span>
        );
      },
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={data}
    />
  );
}