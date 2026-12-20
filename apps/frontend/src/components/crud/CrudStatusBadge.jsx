import {
  CheckCircle2,
  Clock3,
  XCircle,
  ArrowDownCircle,
  ArrowUpCircle,
  Scale,
  Truck,
  PackageCheck,
  Ban,
} from "lucide-react";

export default function CrudStatusBadge({
  status,
}) {
  const variants = {
    ACTIVE: {
      label: "Ativo",
      icon: CheckCircle2,

      className:
        "bg-green-100 text-green-700",
    },

    INACTIVE: {
      label: "Inativo",
      icon: XCircle,

      className:
        "bg-slate-100 text-slate-700",
    },

    DRAFT: {
      label: "Rascunho",
      icon: Clock3,

      className:
        "bg-yellow-100 text-yellow-700",
    },

    APPROVED: {
      label: "Aprovado",
      icon: CheckCircle2,

      className:
        "bg-blue-100 text-blue-700",
    },

    RECEIVED: {
      label: "Recebido",
      icon: PackageCheck,

      className:
        "bg-green-100 text-green-700",
    },

    SHIPPED: {
      label: "Expedido",
      icon: Truck,

      className:
        "bg-indigo-100 text-indigo-700",
    },

    CANCELED: {
      label: "Cancelado",
      icon: Ban,

      className:
        "bg-red-100 text-red-700",
    },

    IN: {
      label: "Entrada",
      icon: ArrowDownCircle,

      className:
        "bg-green-100 text-green-700",
    },

    OUT: {
      label: "Saída",
      icon: ArrowUpCircle,

      className:
        "bg-red-100 text-red-700",
    },

    ADJUSTMENT: {
      label: "Ajuste",
      icon: Scale,

      className:
        "bg-yellow-100 text-yellow-700",
    },
  };

  const config =
    variants[
      status
    ] || {
      label:
        status,

      icon:
        CheckCircle2,

      className:
        "bg-slate-100 text-slate-700",
    };

  const Icon =
    config.icon;

  return (
    <span
      className={`
        inline-flex
        items-center
        gap-2
        px-3
        py-1
        rounded-full
        text-xs
        font-medium
        ${config.className}
      `}
    >
      <Icon size={14} />

      {config.label}
    </span>
  );
}