import KpiCard from "./KpiCard";

export default function KpiGrid({
  metrics,
}) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {metrics.map((item) => (
        <KpiCard
          key={item.title}
          title={item.title}
          value={item.value}
        />
      ))}
    </div>
  );
}
