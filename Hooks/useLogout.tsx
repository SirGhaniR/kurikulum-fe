import { useMutation } from "@tanstack/react-query";
import { logoutRequest } from "../services/authServices";
import { useAuthStore } from "../Store/authStore";

export const useLogout = () => {
    const authStore = useAuthStore();

    return useMutation({
        mutationFn: logoutRequest,
        onSuccess: () => {
            authStore.logout();
        },
        onError: () => {
            authStore.logout();
        },
    });
};
