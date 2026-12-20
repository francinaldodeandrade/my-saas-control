export default function KpiCard({
  title,
  value,
  color = "blue",
}) {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <p className="text-slate-500">
        {title}
      </p>

      <h2
        className={`text-3xl font-bold text-${color}-600`}
      >
        {value}
      </h2>
    </div>
  );
}
