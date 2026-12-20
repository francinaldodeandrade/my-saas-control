import { create } from "zustand";

import authService from "../services/auth.service";

import {
  clearAuthStorage,
  getStoredUser,
} from "../utils/auth.utils";

const useAuthStore = create(
  (set) => ({
    user: getStoredUser(),

    token:
      localStorage.getItem("token") ||
      null,

    tenant:
      JSON.parse(
        localStorage.getItem("tenant")
      ) || null,

    authLoading: false,

    async login(email, password) {
      const response =
        await authService.login(
          email,
          password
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

      localStorage.setItem(
        "tenant",
        JSON.stringify(
          response.user.tenant
        )
      );

      set({
        token: response.token,
        user: response.user,
        tenant:
          response.user.tenant,
      });

      return response;
    },

    async loadUser() {
      try {
        set({
          authLoading: true,
        });

        const user =
          await authService.me();

        localStorage.setItem(
          "user",
          JSON.stringify(user)
        );

        localStorage.setItem(
          "tenant",
          JSON.stringify(
            user.tenant
          )
        );

        set({
          user,
          tenant: user.tenant,
        });
      } catch {
        clearAuthStorage();

        set({
          user: null,
          token: null,
          tenant: null,
        });
      } finally {
        set({
          authLoading: false,
        });
      }
    },

    async logout() {
      await authService.logout();

      clearAuthStorage();

      set({
        token: null,
        user: null,
        tenant: null,
      });
    },
  })
);

export default useAuthStore;