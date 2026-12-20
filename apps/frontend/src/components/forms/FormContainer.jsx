export default function FormContainer({
  children,
  onSubmit,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="
        bg-white
        p-6
        rounded-xl
        shadow
        space-y-4
      "
    >
      {children}
    </form>
  );
}
