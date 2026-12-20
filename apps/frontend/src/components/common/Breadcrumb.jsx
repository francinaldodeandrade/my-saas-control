export default function Breadcrumb({
  items = [],
}) {
  return (
    <div className="flex gap-2 text-sm text-slate-500 mb-4">
      {items.map((item, index) => (
        <span key={index}>
          {item}

          {index < items.length - 1 &&
            " / "}
        </span>
      ))}
    </div>
  );
}
