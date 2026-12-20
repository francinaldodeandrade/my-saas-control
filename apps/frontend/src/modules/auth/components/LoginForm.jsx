import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";

export default function LoginForm({
  register,
  onSubmit,
  handleSubmit,
  loading,
}) {
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <Input
        label="E-mail"
        type="email"
        {...register("email")}
      />

      <Input
        label="Senha"
        type="password"
        {...register("password")}
      />

      <Button
        type="submit"
      >
        {loading
          ? "Entrando..."
          : "Entrar"}
      </Button>
    </form>
  );
}