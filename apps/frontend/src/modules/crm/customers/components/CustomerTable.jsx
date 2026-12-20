import DataTable
  from "../../../../components/tables/DataTable";

import CrudActions
  from "../../../../components/crud/CrudActions";

import CrudStatusBadge
  from "../../../../components/crud/CrudStatusBadge";

export default function CustomerTable({
  customers,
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
      title: "Cliente",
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
      data={customers}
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