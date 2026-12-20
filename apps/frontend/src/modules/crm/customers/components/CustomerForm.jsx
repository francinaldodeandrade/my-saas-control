import Input from "../../../../components/ui/Input";
import Button from "../../../../components/ui/Button";

export default function CustomerForm({
  register,
  handleSubmit,
  onSubmit,
  loading,
}) {
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-xl shadow space-y-4"
    >
      <Input
        label="Nome"
        {...register("name")}
      />

      <Input
        label="Documento"
        {...register("document")}
      />

      <Input
        label="E-mail"
        {...register("email")}
      />

      <Input
        label="Telefone"
        {...register("phone")}
      />

      <Button type="submit">
        {loading ? "Salvando..." : "Salvar"}
      </Button>
    </form>
  );
}
