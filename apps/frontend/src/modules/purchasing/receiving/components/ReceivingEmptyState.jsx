import {
  PackageCheck,
} from "lucide-react";

export default function ReceivingEmptyState() {
  return (
    <div
      className="
        bg-white
        rounded-xl
        border
        p-12
        text-center
      "
    >
      <PackageCheck
        size={48}
        className="
          mx-auto
          text-slate-400
        "
      />

      <h3 className="mt-4 text-lg font-semibold">
        Nenhum recebimento encontrado
      </h3>

      <p className="text-slate-500 mt-2">
        Os recebimentos aparecerão aqui
        após o recebimento dos pedidos
        aprovados.
      </p>
    </div>
  );
}