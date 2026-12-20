import {
  Eye,
  Pencil,
  Copy,
  Trash2,
  Power,
  MoreHorizontal,
} from "lucide-react";

export default function CrudActions({
  onView,
  onEdit,
  onDuplicate,
  onToggle,
  onDelete,
}) {
  function ActionButton({
    icon: Icon,
    title,
    color,
    onClick,
  }) {
    return (
      <button className="crud-action-btn crud-view"
        type="button"
        title={title}
        onClick={onClick}
        className={`
          p-2
          rounded-lg
          transition-all
          hover:bg-slate-100
          ${color}
        `}
      >
        <Icon size={16} />
      </button>
    );
  }

  return (
    <div className="flex items-center justify-end gap-1">
      {onView && (
        <ActionButton
          icon={Eye}
          title="Visualizar"
          color="text-slate-600"
          onClick={onView}
        />
      )}

      {onEdit && (
        <ActionButton
          icon={Pencil}
          title="Editar"
          color="text-blue-600"
          onClick={onEdit}
        />
      )}

      {onDuplicate && (
        <ActionButton
          icon={Copy}
          title="Duplicar"
          color="text-indigo-600"
          onClick={onDuplicate}
        />
      )}

      {onToggle && (
        <ActionButton
          icon={Power}
          title="Ativar / Desativar"
          color="text-amber-600"
          onClick={onToggle}
        />
      )}

      {onDelete && (
        <ActionButton
          icon={Trash2}
          title="Excluir"
          color="text-red-600"
          onClick={onDelete}
        />
      )}
    </div>
  );
}