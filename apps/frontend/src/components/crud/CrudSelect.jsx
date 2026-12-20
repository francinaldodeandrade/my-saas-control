export default function CrudSelect({
  value,
  onChange,
  children,
}) {
  return (
    <select
      value={value}
      onChange={
        onChange
      }
      className="
        crud-select
      "
    >
      {children}
    </select>
  );
}