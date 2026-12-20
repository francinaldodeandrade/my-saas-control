// export default function PurchaseStatusBadge({
//   status,
// }) {
//   const labels = {
//     DRAFT: "Rascunho",
//     APPROVED: "Aprovado",
//     RECEIVED: "Recebido",
//     CANCELED: "Cancelado",
//   };

//   const colors = {
//     DRAFT: "bg-slate-200",
//     APPROVED: "bg-blue-200",
//     RECEIVED: "bg-green-200",
//     CANCELED: "bg-red-200",
//   };

//   return (
//     <span
//       className={`
//         px-2 py-1 rounded text-sm
//         ${colors[status]}
//       `}
//     >
//       {labels[status]}
//     </span>
//   );
// }

import {
  FileText,
  CheckCircle2,
  PackageCheck,
  Ban,
} from "lucide-react";

export default function PurchaseStatusBadge({
  status,
}) {
  switch (status) {
    case "DRAFT":
      return (
        <span
          className="
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-slate-100
            px-3
            py-1
            text-xs
            font-medium
            text-slate-700
          "
        >
          <FileText size={14} />
          Rascunho
        </span>
      );

    case "APPROVED":
      return (
        <span
          className="
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-blue-100
            px-3
            py-1
            text-xs
            font-medium
            text-blue-700
          "
        >
          <CheckCircle2
            size={14}
          />
          Aprovado
        </span>
      );

    case "RECEIVED":
      return (
        <span
          className="
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-green-100
            px-3
            py-1
            text-xs
            font-medium
            text-green-700
          "
        >
          <PackageCheck
            size={14}
          />
          Recebido
        </span>
      );

    case "CANCELED":
      return (
        <span
          className="
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-red-100
            px-3
            py-1
            text-xs
            font-medium
            text-red-700
          "
        >
          <Ban size={14} />
          Cancelado
        </span>
      );

    default:
      return (
        <span
          className="
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-slate-100
            px-3
            py-1
            text-xs
            font-medium
            text-slate-700
          "
        >
          {status}
        </span>
      );
  }
}