import {
  ArrowDownCircle,
  ArrowUpCircle,
  Scale,
} from "lucide-react";

import DataTable from "../../../../components/tables/DataTable";
import CrudActions from "../../../../components/crud/CrudActions";
import CrudStatusBadge from "../../../../components/crud/CrudStatusBadge";

export default function StockMovementTable({
  movements,
  onEdit,
  onDelete,
}) {
  const columns = [
    {
      key: "createdAt",
      title: "Data",

      render: (row) =>
        new Date(
          row.createdAt
        ).toLocaleString("pt-BR"),
    },

    {
      key: "product",
      title: "Produto",

      render: (row) => (
        <div>
          <div className="font-medium">
            {row.product?.name}
          </div>

          <div className="text-xs text-slate-500">
            {row.product?.code}
          </div>
        </div>
      ),
    },

    {
      key: "warehouse",
      title: "Depósito",

      render: (row) => (
        <span>
          {row.warehouse?.name}
        </span>
      ),
    },

    {
      key: "type",
      title: "Movimento",

      // render: (row) => {
      //   switch (row.type) {
      //     case "IN":
      //       return (
      //         <span
      //           className="
      //             inline-flex
      //             items-center
      //             gap-2
      //             rounded-full
      //             bg-green-100
      //             px-3
      //             py-1
      //             text-xs
      //             font-medium
      //             text-green-700
      //           "
      //         >
      //           <ArrowDownCircle size={14} />
      //           Entrada
      //         </span>
      //       );

      //     case "OUT":
      //       return (
      //         <span
      //           className="
      //             inline-flex
      //             items-center
      //             gap-2
      //             rounded-full
      //             bg-red-100
      //             px-3
      //             py-1
      //             text-xs
      //             font-medium
      //             text-red-700
      //           "
      //         >
      //           <ArrowUpCircle size={14} />
      //           Saída
      //         </span>
      //       );

      //     default:
      //       return (
      //         <span
      //           className="
      //             inline-flex
      //             items-center
      //             gap-2
      //             rounded-full
      //             bg-yellow-100
      //             px-3
      //             py-1
      //             text-xs
      //             font-medium
      //             text-yellow-700
      //           "
      //         >
      //           <Scale size={14} />
      //           Ajuste
      //         </span>
      //       );
      //   }
      // },
     
      render: (row) => (
      <CrudStatusBadge
      status={row.type}
      />
    ),
    },

    {
      key: "quantity",
      title: "Quantidade",

      render: (row) => (
        <span className="font-semibold">
          {Number(row.quantity)}
        </span>
      ),
    },

    {
      key: "notes",
      title: "Observação",

      render: (row) => (
        <span className="text-slate-500">
          {row.notes || "-"}
        </span>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={movements}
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