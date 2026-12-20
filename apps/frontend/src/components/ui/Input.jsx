import "../../styles/crud.css";

export default function Input({
  label,
  error,
  ...props
}) {
  return (
    <div className="crud-field">
      {label && (
        <label className="crud-input-label">
          {label}
        </label>
      )}

      <input
        className="crud-input"
        {...props}
      />

      {error && (
        <span className="crud-error">
          {error}
        </span>
      )}
    </div>
  );
}