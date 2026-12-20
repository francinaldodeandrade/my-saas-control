import { useState }
  from "react";

import {
  useNavigate,
} from "react-router-dom";

import DataTable
  from "../../../../components/tables/DataTable";

import Button
  from "../../../../components/ui/Button";

import PurchaseStatusBadge
  from "./PurchaseStatusBadge";

import {
  useApprovePurchaseOrder,
} from "../hooks/useApprovePurchaseOrder";

import {
  useCancelPurchaseOrder,
} from "../hooks/useCancelPurchaseOrder";

import {
  useReceivePurchaseOrder,
} from "../../receiving/hooks/useReceivePurchaseOrder";

export default function PurchaseOrderTable({
  orders = [],
}) {
  const navigate =
    useNavigate();

  const approveMutation =
    useApprovePurchaseOrder();

  const cancelMutation =
    useCancelPurchaseOrder();

  const receiveMutation =
    useReceivePurchaseOrder();

  const [
    processingId,
    setProcessingId,
  ] = useState(null);

  const columns = [
    {
      key: "code",
      title: "Pedido",
    },

    {
      key: "supplier",
      title: "Fornecedor",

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
          row.totalAmount || 0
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

      render: (row) => {
        const loading =
          processingId ===
          row.id;

        if (
          row.status ===
          "DRAFT"
        ) {
          return (
            <div className="flex gap-2">
              <Button
                onClick={() =>
                  navigate(
                    `/purchasing/orders/edit/${row.id}`
                  )
                }
              >
                Editar
              </Button>

              <Button
                disabled={
                  loading
                }
                onClick={async () => {
                  try {
                    setProcessingId(
                      row.id
                    );

                    await approveMutation.mutateAsync(
                      row.id
                    );
                  } finally {
                    setProcessingId(
                      null
                    );
                  }
                }}
              >
                {loading
                  ? "Aprovando..."
                  : "Aprovar"}
              </Button>

              <Button
                disabled={
                  loading
                }
                onClick={async () => {
                  try {
                    setProcessingId(
                      row.id
                    );

                    await cancelMutation.mutateAsync(
                      row.id
                    );
                  } finally {
                    setProcessingId(
                      null
                    );
                  }
                }}
              >
                {loading
                  ? "Cancelando..."
                  : "Cancelar"}
              </Button>
            </div>
          );
        }

        if (
          row.status ===
          "APPROVED"
        ) {
          return (
            <div className="flex gap-2">
              <Button
                onClick={() =>
                  navigate(
                    `/purchasing/orders/view/${row.id}`
                  )
                }
              >
                Visualizar
              </Button>

              <Button
                disabled={
                  loading
                }
                onClick={async () => {
                  try {
                    setProcessingId(
                      row.id
                    );

                    await receiveMutation.mutateAsync(
                      row.id
                    );
                  } finally {
                    setProcessingId(
                      null
                    );
                  }
                }}
              >
                {loading
                  ? "Recebendo..."
                  : "Receber"}
              </Button>
            </div>
          );
        }

        if (
          row.status ===
          "RECEIVED"
        ) {
          return (
            <Button
              onClick={() =>
                navigate(
                  `/purchasing/orders/view/${row.id}`
                )
              }
            >
              Visualizar
            </Button>
          );
        }

        if (
          row.status ===
          "CANCELED"
        ) {
          return (
            <Button
              onClick={() =>
                navigate(
                  `/purchasing/orders/view/${row.id}`
                )
              }
            >
              Visualizar
            </Button>
          );
        }

        return "-";
      },
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={orders}
    />
  );
}