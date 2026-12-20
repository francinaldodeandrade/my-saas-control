// import {
//   ArrowDownCircle,
//   ArrowUpCircle,
//   Package,
//   Scale,
// } from "lucide-react";

// import CrudCards from "../../../../components/crud/CrudCards";

// export default function StockMovementStatsCards({
//   movements = [],
// }) {
//   const totalIn = movements
//     .filter(
//       (movement) =>
//         movement.type === "IN"
//     )
//     .reduce(
//       (total, movement) =>
//         total +
//         Number(
//           movement.quantity
//         ),
//       0
//     );

//   const totalOut =
//     movements
//       .filter(
//         (movement) =>
//           movement.type ===
//           "OUT"
//       )
//       .reduce(
//         (
//           total,
//           movement
//         ) =>
//           total +
//           Number(
//             movement.quantity
//           ),
//         0
//       );

//   const totalAdjustments =
//     movements.filter(
//       (movement) =>
//         movement.type ===
//         "ADJUSTMENT"
//     ).length;

//   const cards = [
//     {
//       title: "Entradas",
//       value: totalIn,
//       icon: ArrowDownCircle,
//     },

//     {
//       title: "Saídas",
//       value: totalOut,
//       icon: ArrowUpCircle,
//     },

//     {
//       title: "Ajustes",
//       value:
//         totalAdjustments,
//       icon: Scale,
//     },

//     {
//       title: "Movimentos",
//       value:
//         movements.length,
//       icon: Package,
//     },
//   ];

//   return (
//     <CrudCards
//       cards={cards}
//     />
//   );
// }

import CrudCards
  from "../../../../components/crud/CrudCards";

import {
  ArrowDownCircle,
  ArrowUpCircle,
  Package,
  Scale,
} from "lucide-react";

export default function StockMovementStatsCards({
  movements = [],
}) {
  const cards = [
    {
      title: "Entradas",
      value: movements.filter(
        (m) => m.type === "IN"
      ).length,
      icon: ArrowDownCircle,
    },

    {
      title: "Saídas",
      value: movements.filter(
        (m) => m.type === "OUT"
      ).length,
      icon: ArrowUpCircle,
    },

    {
      title: "Ajustes",
      value: movements.filter(
        (m) =>
          m.type ===
          "ADJUSTMENT"
      ).length,
      icon: Scale,
    },

    {
      title: "Movimentos",
      value: movements.length,
      icon: Package,
    },
  ];

  return (
    <CrudCards
      cards={cards}
    />
  );
}