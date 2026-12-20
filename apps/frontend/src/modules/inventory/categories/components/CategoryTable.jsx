import DataTable
  from "../../../../components/tables/DataTable";

import CrudActions
  from "../../../../components/crud/CrudActions";

import CrudStatusBadge
  from "../../../../components/crud/CrudStatusBadge";

export default function CategoryTable({
  categories,
  onEdit,
  onDelete,
}) {
  const columns = [
    {
      key: "name",
      title: "Categoria",
    },

    {
      key: "description",
      title: "Descrição",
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
      data={categories}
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
