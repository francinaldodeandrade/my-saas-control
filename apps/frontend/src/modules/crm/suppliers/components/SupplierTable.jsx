import DataTable
  from "../../../../components/tables/DataTable";

import CrudActions
  from "../../../../components/crud/CrudActions";

import CrudStatusBadge
  from "../../../../components/crud/CrudStatusBadge";

export default function SupplierTable({
  suppliers,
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
      title: "Fornecedor",
    },

    {
      key: "document",
      title: "Documento",
    },

    {
      key: "phone",
      title: "Telefone",
    },

    {
      key: "email",
      title: "E-mail",
    },

    {
      key: "active",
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
      data={suppliers}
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