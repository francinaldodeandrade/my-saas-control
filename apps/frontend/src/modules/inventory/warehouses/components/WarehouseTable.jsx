import DataTable
  from "../../../../components/tables/DataTable";

import CrudActions
  from "../../../../components/crud/CrudActions";

import CrudStatusBadge
  from "../../../../components/crud/CrudStatusBadge";

export default function WarehouseTable({
  warehouses,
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
      title: "Depósito",
    },

    {
      key: "warehouseType",
      title: "Tipo",

      render: (row) => {
        const labels = {
          RAW_MATERIAL:
            "Matéria Prima",

          FINISHED_PRODUCT:
            "Produto Acabado",

          SALES:
            "Vendas",

          EXPEDITION:
            "Expedição",
        };

        return (
          <span>
            {
              labels[
                row.warehouseType
              ]
            }
          </span>
        );
      },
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
      data={warehouses}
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
