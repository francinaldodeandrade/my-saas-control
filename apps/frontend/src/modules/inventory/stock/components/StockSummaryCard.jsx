export default function StockSummaryCard({
  title,
  value,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="text-slate-500">
        {title}
      </h3>

      <p className="text-3xl font-bold mt-2">
        {value}
      </p>
    </div>
  );
}