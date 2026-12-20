import {
  Package,
  CheckCircle2,
  Ban,
  Boxes,
} from "lucide-react";

import CrudCards
  from "../../../../components/crud/CrudCards";

export default function ProductStatsCards({
  products = [],
}) {
  const active =
    products.filter(
      (p) => p.active
    ).length;

  const inactive =
    products.filter(
      (p) => !p.active
    ).length;

  const cards = [
    {
      title: "Produtos",
      value:
        products.length,

      icon: Package,

      iconBg:
        "bg-blue-100",

      iconColor:
        "text-blue-600",
    },

    {
      title: "Ativos",
      value: active,

      icon:
        CheckCircle2,

      iconBg:
        "bg-green-100",

      iconColor:
        "text-green-600",
    },

    {
      title: "Inativos",
      value: inactive,

      icon: Ban,

      iconBg:
        "bg-red-100",

      iconColor:
        "text-red-600",
    },

    {
      title: "Controlados",
      value:
        products.filter(
          (p) =>
            p.stockControlled
        ).length,

      icon: Boxes,

      iconBg:
        "bg-yellow-100",

      iconColor:
        "text-yellow-600",
    },
  ];

  return (
    <CrudCards
      cards={cards}
    />
  );
}