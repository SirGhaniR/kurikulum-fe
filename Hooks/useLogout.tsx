import { useMutation } from "@tanstack/react-query";
import { logoutRequest } from "../services/authServices";
import { useAuthStore } from "../Store/authStore";
import { useRouter } from "next/navigation";

export const useLogout = () => {
    const authStore = useAuthStore();
    const router = useRouter(); 

    return useMutation({
        mutationFn: logoutRequest,
        onSuccess: () => {
            authStore.logout();
            router.push("/")

        },
        onError: () => {
            authStore.logout();
            router.push('/')
        },
    });
};
