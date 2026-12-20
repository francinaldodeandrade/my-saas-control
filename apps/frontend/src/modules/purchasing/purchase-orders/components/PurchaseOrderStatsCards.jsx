import CrudCards
  from "../../../../components/crud/CrudCards";

import {
  ShoppingCart,
  FileText,
  CheckCircle2,
  PackageCheck,
  DollarSign,
} from "lucide-react";

export default function PurchaseOrderStatsCards({
  orders = [],
}) {
  const totalOrders =
    orders.length;

  const draftOrders =
    orders.filter(
      (order) =>
        order.status ===
        "DRAFT"
    ).length;

  const approvedOrders =
    orders.filter(
      (order) =>
        order.status ===
        "APPROVED"
    ).length;

  const receivedOrders =
    orders.filter(
      (order) =>
        order.status ===
        "RECEIVED"
    ).length;

  const totalAmount =
    orders.reduce(
      (acc, order) =>
        acc +
        Number(
          order.totalAmount || 0
        ),
      0
    );

  return (
    <CrudCards
      cards={[
        {
          title:
            "Pedidos",

          value:
            totalOrders,

          icon:
            ShoppingCart,
        },

        {
          title:
            "Rascunhos",

          value:
            draftOrders,

          icon:
            FileText,
        },

        {
          title:
            "Aprovados",

          value:
            approvedOrders,

          icon:
            CheckCircle2,
        },

        {
          title:
            "Recebidos",

          value:
            receivedOrders,

          icon:
            PackageCheck,
        },

        {
          title:
            "Valor Total",

          value:
            totalAmount.toLocaleString(
              "pt-BR",
              {
                style:
                  "currency",
                currency:
                  "BRL",
              }
            ),

          icon:
            DollarSign,
        },
      ]}
    />
  );
}