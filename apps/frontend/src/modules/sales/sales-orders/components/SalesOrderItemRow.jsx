import Input from "../../../../../components/ui/Input";

export default function SalesOrderItemRow({
  register,
  index,
}) {
  return (
    <div className="grid grid-cols-4 gap-2">
      <Input
        {...register(
          `items.${index}.productId`
        )}
      />

      <Input
        type="number"
        {...register(
          `items.${index}.quantity`
        )}
      />

      <Input
        type="number"
        {...register(
          `items.${index}.unitPrice`
        )}
      />

      <Input disabled />
    </div>
  );
}
