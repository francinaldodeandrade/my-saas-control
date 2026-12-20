import "../../styles/crud.css";

export default function Select({
  label,
  options = [],
  ...props
}) {
  return (
    <div className="crud-field">
      {label && (
        <label className="crud-input-label">
          {label}
        </label>
      )}

      <select
        className="crud-select"
        {...props}
      >
        <option value="">
          Selecione
        </option>

        {options.map(
          (item) => (
            <option
              key={item.value}
              value={item.value}
            >
              {item.label}
            </option>
          )
        )}
      </select>
    </div>
  );
}