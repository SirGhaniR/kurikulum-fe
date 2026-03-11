"use client"

import { useAuthStore } from "@/Store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PublicRoute({ children }: { children: React.ReactNode }) {

    const token = useAuthStore((s) => s.access_token);
    const router = useRouter();


    useEffect(() => {
        if (!!token) {
            router.replace("/dashboard");
        }
    }, [token]);

    return <>{children}</>;
}
