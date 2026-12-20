import Input from "../../../../../components/ui/Input";

export default function PurchaseOrderItemRow({
  register,
  index,
}) {
  return (
    <div className="grid grid-cols-4 gap-2">
      <Input
        placeholder="Produto"
        {...register(
          `items.${index}.productId`
        )}
      />

      <Input
        type="number"
        placeholder="Qtd"
        {...register(
          `items.${index}.quantity`
        )}
      />

      <Input
        type="number"
        placeholder="Valor"
        {...register(
          `items.${index}.unitPrice`
        )}
      />

      <Input
        disabled
        placeholder="Total"
      />
    </div>
  );
}
