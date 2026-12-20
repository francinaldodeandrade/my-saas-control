export default function EmptyState({
  title = "Nenhum registro encontrado",
}) {
  return (
    <div className="bg-white rounded-xl p-10 text-center">
      <p className="text-slate-500">
        {title}
      </p>
    </div>
  );
}
