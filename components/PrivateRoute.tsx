"use client"

import { JSX, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../Store/authStore";

export default function PrivateRoute({ children }: { children: JSX.Element }) {
    const token = useAuthStore((s) => s.access_token);
    const router = useRouter();

    useEffect(() => {
        if (!token) {
            router.replace("/");
        }
    }, [token]);

    return children;
}
