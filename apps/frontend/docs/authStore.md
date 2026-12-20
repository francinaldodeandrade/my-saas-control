// import { create } from "zustand";

// const useAuthStore = create((set) => ({
//   user: null,
//   token: localStorage.getItem("token"),

// // const useAuthStore = create(
// //   (set) => ({
// //     user:
// //       JSON.parse(
// //         localStorage.getItem(
// //           "user"
// //         )
// //       ) || null,

// //     token:
// //       localStorage.getItem(
// //         "token"
// //       ),

//   setUser: (user) =>
//     set({
//       user,
//     }),

//   login: ({ user, token }) => {
//     localStorage.setItem("token", token);
//     localStorage.setItem(
//       "user",
//       JSON.stringify(user)
//     );

//     set({
//       user,
//       token,
//     });
//   },

//   logout: () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");

//     set({
//       user: null,
//       token: null,
//     });
//   },
// }));

// export default useAuthStore;

// import { create } from "zustand";
// import authService from "../services/auth.service";

// const storedUser = localStorage.getItem("user");

// const useAuthStore = create((set) => ({
//   user: storedUser
//     ? JSON.parse(storedUser)
//     : null,

//   token:
//     localStorage.getItem("token") ||
//     null,

//   async login(email, password) {
//     const response =
//       await authService.login(
//         email,
//         password
//       );

//     localStorage.setItem(
//       "token",
//       response.token
//     );

//     localStorage.setItem(
//       "user",
//       JSON.stringify(response.user)
//     );

//     set({
//       token: response.token,
//       user: response.user,
//     });

//     return response;
//   },

//   logout() {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");

//     set({
//       token: null,
//       user: null,
//     });
//   },
// }));

// export default useAuthStore;

import { create } from "zustand";
import authService from "../services/auth.service";

let storedUser = null;

try {
  const userData =
    localStorage.getItem("user");

  console.log(
    "[AUTH STORE] User LocalStorage:",
    userData
  );

  if (userData) {
    storedUser = JSON.parse(userData);
  }
} catch (error) {
  console.error(
    "[AUTH STORE] Erro ao ler usuário do LocalStorage:",
    error
  );

  localStorage.removeItem("user");
}

const useAuthStore = create((set) => ({
  user: storedUser,

  token:
    localStorage.getItem("token") ||
    null,

  async login(email, password) {
    try {
      console.log(
        "[AUTH STORE] Login iniciado",
        {
          email,
        }
      );

      const response =
        await authService.login(
          email,
          password
        );

      console.log(
        "[AUTH STORE] Resposta Backend:",
        response
      );

      localStorage.setItem(
        "token",
        response.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(
          response.user
        )
      );

      console.log(
        "[AUTH STORE] Token salvo:",
        response.token
      );

      console.log(
        "[AUTH STORE] Usuário salvo:",
        response.user
      );

      set({
        token: response.token,
        user: response.user,
      });

      return response;
    } catch (error) {
      console.error(
        "[AUTH STORE] Erro Login:",
        error
      );

      throw error;
    }
  },

  logout() {
    console.log(
      "[AUTH STORE] Logout"
    );

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    set({
      token: null,
      user: null,
    });
  },
}));

export default useAuthStore;