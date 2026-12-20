export default function WarehouseTypeBadge({
  type,
}) {
  const labels = {
    RAW_MATERIAL:
      "Matéria Prima",

    FINISHED_PRODUCT:
      "Produto Acabado",

    SALES:
      "Vendas",

    EXPEDITION:
      "Expedição",
  };

  return (
    <span
      className="
      px-2
      py-1
      rounded
      bg-slate-100
      text-sm
    "
    >
      {labels[type]}
    </span>
  );
}
