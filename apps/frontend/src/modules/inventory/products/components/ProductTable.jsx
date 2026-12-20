import DataTable
  from "../../../../components/tables/DataTable";

import CrudActions
  from "../../../../components/crud/CrudActions";

import CrudStatusBadge
  from "../../../../components/crud/CrudStatusBadge";

export default function ProductTable({
  products,
  onEdit,
  onDelete,
}) {
  const columns = [
    {
      key: "code",
      title: "Código",
    },

    {
      key: "name",
      title: "Produto",
    },

    {
      key: "productType",
      title: "Tipo",
    },

    {
      key: "costPrice",
      title: "Custo",

      render: (row) =>
        Number(
          row.costPrice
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
      key: "salePrice",
      title: "Venda",

      render: (row) =>
        Number(
          row.salePrice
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
        <CrudStatusBadge
          status={
            row.active
              ? "ACTIVE"
              : "INACTIVE"
          }
        />
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={products}
      actions={(row) => (
        <CrudActions
  onEdit={() =>
    onEdit?.(row)
  }

  onDelete={() =>
    onDelete?.(row)
  }
/>
      )}
    />
  );
}