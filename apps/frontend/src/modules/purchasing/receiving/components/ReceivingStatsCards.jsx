import CrudCards
  from "../../../../components/crud/CrudCards";

import {
  PackageCheck,
  DollarSign,
  TrendingUp,
  Receipt,
  Truck,
} from "lucide-react";

export default function ReceivingStatsCards({
  orders = [],
  previousOrders = [],
}) {
  const totalReceivings =
    orders.length;

  const totalAmount =
    orders.reduce(
      (acc, order) =>
        acc +
        Number(
          order.totalAmount || 0
        ),
      0
    );

  const averageTicket =
    totalReceivings > 0
      ? totalAmount /
        totalReceivings
      : 0;

  const previousAmount =
    previousOrders.reduce(
      (acc, order) =>
        acc +
        Number(
          order.totalAmount || 0
        ),
      0
    );

  const variation =
    previousAmount > 0
      ? (
          ((totalAmount -
            previousAmount) /
            previousAmount) *
          100
        ).toFixed(1)
      : 0;

  const suppliers =
    new Set(
      orders.map(
        (order) =>
          order.supplier?.id
      )
    ).size;

  return (
    <CrudCards
      cards={[
        {
          title:
            "Recebimentos",
          value:
            totalReceivings,
          icon:
            PackageCheck,
        },

        {
          title:
            "Valor Recebido",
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

        {
          title:
            "Ticket Médio",
          value:
            averageTicket.toLocaleString(
              "pt-BR",
              {
                style:
                  "currency",
                currency:
                  "BRL",
              }
            ),
          icon:
            Receipt,
        },

        {
          title:
            "Fornecedores",
          value:
            suppliers,
          icon:
            Truck,
        },

        {
          title:
            "Vs. Mês Anterior",
          value:
            `${variation}%`,
          icon:
            TrendingUp,
        },
      ]}
    />
  );
}