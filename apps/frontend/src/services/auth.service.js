// import api from "./axios";

// const authService = {
//   login: async (email, password) => {
//     const { data } = await api.post(
//       "/auth/login",
//       {
//         email,
//         password,
//       }
//     );

//     return data;
//   },

//   me: async () => {
//     const { data } = await api.get(
//       "/auth/me"
//     );

//     return data;
//   },

//   logout: () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//   },
// };

// export default authService;

import api from "./axios";

const authService = {
  async login(email, password) {
    const { data } = await api.post(
      "/auth/login",
      {
        email,
        password,
      }
    );

    return data;
  },

  

  async me() {
    const { data } = await api.get(
      "/auth/me"
    );

    return data;
  },

  async logout() {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error(error);
    }
  },
};

export default authService;

// import axios from "axios";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_URL,
// });

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default api;