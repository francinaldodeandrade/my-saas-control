export default function StatCard({
  title,
  value,
}) {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <p className="text-slate-500">
        {title}
      </p>

      <h3 className="text-3xl font-bold mt-2">
        {value}
      </h3>
    </div>
  );
}
