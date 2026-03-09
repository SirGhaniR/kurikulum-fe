import { create } from "zustand";
import { AuthState } from "@/types";
import { persist } from "zustand/middleware";

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            access_token: null,
            refresh_token: null,

            setAuth: (user, access_token, refresh_token) => {
                set({ user, access_token, refresh_token });
            },

            logout: () => {
                set({ user: null, access_token: null, refresh_token: null });
            },
        }),
        {
            name: "cbt-auth-storage", // ✅ key di localStorage
        }
    )
);
