export default function Card({
  title,
  children,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      {title && (
        <h3 className="font-semibold mb-4">
          {title}
        </h3>
      )}

      {children}
    </div>
  );
}
