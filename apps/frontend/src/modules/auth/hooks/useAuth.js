// import useAuthStore from "../../../stores/authStore";

// export default function useAuth() {
//   const store = useAuthStore();

//   return {
//     user: store.user,
//     token: store.token,

//     login: store.login,
//     logout: store.logout,

//     isAuthenticated:
//       !!store.token,
//   };
// }

import useAuthStore from "../../../stores/authStore";

export default function useAuth() {
  const store = useAuthStore();

  return {
    user: store.user,
    token: store.token,
    tenant: store.tenant,

    login: store.login,
    logout: store.logout,

    loadUser: store.loadUser,

    authLoading:
      store.authLoading,

    isAuthenticated:
      !!store.token,
  };
}