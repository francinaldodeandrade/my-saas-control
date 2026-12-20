import Button from "../../../../../components/ui/Button";

export default function PurchaseOrderForm({
  children,
  handleSubmit,
  onSubmit,
}) {
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-xl shadow space-y-4"
    >
      {children}

      <Button type="submit">
        Salvar Pedido
      </Button>
    </form>
  );
}
