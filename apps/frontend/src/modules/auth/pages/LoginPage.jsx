import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import LoginForm from "../components/LoginForm";

import useAuthStore from "../../../stores/authStore";

export default function LoginPage() {
  const navigate = useNavigate();

  const { login } = useAuthStore();

  const methods = useForm();

  const [loading, setLoading] =
    useState(false);

  async function onSubmit(data) {
    try {
      setLoading(true);

      await login(
        data.email,
        data.password
      );

      navigate("/dashboard");

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

//   async function onSubmit(data) {
//   console.log("FORM DATA:", data);
//   console.log("EMAIL:", data.email);
//   console.log("PASSWORD:", data.password);

//   try {
//     setLoading(true);

//     const result =
//       await login(
//         data.email,
//         data.password
//       );

//     console.log(
//       "LOGIN OK",
//       result
//     );

//     navigate("/dashboard");
//   } catch (error) {
//     console.error(
//       "LOGIN ERROR"
//     );

//     console.error(
//       error.response?.status
//     );

//     console.error(
//       error.response?.data
//     );
//   } finally {
//     setLoading(false);
//   }
// }

  return (
    <div
      className="
        bg-white
        p-8
        rounded-xl
        shadow
        w-full
        max-w-md
      "
    >
      <h1
        className="
          text-2xl
          font-bold
          mb-6
        "
      >
        Entrar
      </h1>

      <LoginForm
        register={methods.register}
        handleSubmit={
          methods.handleSubmit
        }
        onSubmit={onSubmit}
        loading={loading}
      />
    </div>
  );
}

// export default function LoginPage() {
//   return (
//     <div
//       style={{
//         padding: "40px",
//         background: "#fff",
//         borderRadius: "8px",
//       }}
//     >
//       <h1>Login funcionando</h1>

//       <p>Se você está vendo esta mensagem, a rota /login está funcionando.</p>
//     </div>
//   );
// }
