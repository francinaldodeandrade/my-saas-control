export default function Button({
  children,
  type = "button",
  variant = "primary",
  ...props
}) {
  const styles = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white",

    danger:
      "bg-red-600 hover:bg-red-700 text-white",

    secondary:
      "bg-slate-200 hover:bg-slate-300",
  };

  return (
    <button
      type={type}
      className={`
        px-4 py-2 rounded-lg
        transition
        ${styles[variant]}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
