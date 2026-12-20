import DataTable
  from "../../../../components/tables/DataTable";

import CrudActions
  from "../../../../components/crud/CrudActions";

import CrudStatusBadge
  from "../../../../components/crud/CrudStatusBadge";

export default function UnitTable({
  units,
  onEdit,
}) {
  const columns = [
    {
      key: "code",
      title: "Código",
    },

    {
      key: "name",
      title: "Nome",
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
      data={units}
      actions={(row) => (
        <CrudActions
          onEdit={() =>
            onEdit?.(row)
          }
        />
      )}
    />
  );
}