// import { useEffect } from "react";

// import api from "../../../services/axios";

// export default function TestApiPage() {
//   useEffect(() => {
//     async function load() {
//       try {
//         const response =
//           await api.get(
//             "/customers"
//           );

//         console.log(
//           "API OK",
//           response.data
//         );
//       } catch (error) {
//         console.error(
//           "API ERRO",
//           error
//         );
//       }
//     }

//     load();
//   }, []);

//   return (
//     <h1>
//       Verifique o Console
//     </h1>
//   );
// }

import { useState } from "react";

import api from "../../../services/axios";

export default function TestApiPage() {
  const [result, setResult] =
    useState(null);

  async function testLogin() {
    try {
      console.log(
        "Iniciando teste..."
      );

      const response =
        await api.post(
          "/auth/login",
          {
            email:
              "admin@saasdev.local",
            password:
              "123456",
          }
        );

      console.log(
        "SUCESSO",
        response.data
      );

      setResult(
        response.data
      );
    } catch (error) {
      console.error(
        "ERRO LOGIN"
      );

      console.error(error);

      console.error(
        error.response?.data
      );

      setResult(
        error.response?.data
      );
    }
  }

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>
        Teste Login API
      </h1>

      <button
        onClick={
          testLogin
        }
      >
        Testar Login
      </button>

      <pre>
        {JSON.stringify(
          result,
          null,
          2
        )}
      </pre>
    </div>
  );
}