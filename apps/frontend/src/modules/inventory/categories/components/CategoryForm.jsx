import Input from "../../../../components/ui/Input";
import Button from "../../../../components/ui/Button";

export default function CategoryForm({
  register,
  handleSubmit,
  onSubmit,
}) {
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-xl shadow space-y-4"
    >
      <Input
        label="Categoria"
        {...register("name")}
      />

      <Input
        label="Descrição"
        {...register("description")}
      />

      <Button type="submit">
        Salvar
      </Button>
    </form>
  );
}
