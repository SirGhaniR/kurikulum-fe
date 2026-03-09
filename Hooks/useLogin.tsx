import { useMutation } from "@tanstack/react-query";
import { loginRequest } from "../services/authServices";
import axios from "axios";
import { useAuthStore } from "../Store/authStore";
import { LoginPayload, User } from "../types";

export function useLogin() {
    const setAuth = useAuthStore((s) => s.setAuth);

    return useMutation({
        mutationFn: async (payload: LoginPayload) => {
            const response = await loginRequest(payload);
            return response.data;
        },

        onSuccess: (data: {
            token: string;
            user: User;
            access_token: string;
            refresh_token: string;
        }) => {
            setAuth(data?.user, data?.access_token, data?.refresh_token);
        },

        onError: (err) => {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data.message)
            }
        }
    });
}
