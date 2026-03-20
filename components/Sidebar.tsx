"use client"

import { useEffect, useMemo, useState } from "react";
import { menus, teacherMenus } from "../utils";
import { LogOut } from "lucide-react";
// import { useLogout } from "@/Hooks/useLogout";
import { logo } from "@/assets";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User } from "@/types";
import { useLogout } from "@/Hooks/useLogout";

export default function Sidebar(
    { user }: { user: User }
) {
    const { mutate: logout, isPending } = useLogout();
    const location = usePathname();
    const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

    useEffect(() => {
        const handler = () => setIsDesktop(window.innerWidth >= 768);
        window.addEventListener("resize", handler);
        return () => window.removeEventListener("resize", handler);
    }, []);

    const role = useMemo(() => {
        if (!user?.role?.length) return null;
        return user.role[0].name.toLowerCase();
    }, [user]);

    const sidebarMenus = useMemo(() => {
        if (role === "teacher") return teacherMenus;
        if (role === "curricullum") return menus;
        return [];
    }, [role]);

    return (
        <aside
            className={`
            ${!isDesktop && 'hidden'}
            fixed top-0 left-0
            w-[220px]
            h-screen
            bg-slate-800
            text-white
            p-5
            flex flex-col
            z-40
        `}
        >
            <Image src={logo} alt="Logo" className="h-30 w-30 border-2 border-white p-4 rounded mx-auto mb-6" />

            <nav className="space-y-2 flex-1 overflow-y-auto">
                {sidebarMenus.map((menu) => (
                    <Link
                        key={menu.path}
                        href={menu.path}
                        className={`flex items-center gap-3 px-3 py-2 rounded-md transition ${location === menu.path
                            ? "bg-sky-600"
                            : "hover:bg-slate-700"
                            }`}
                    >
                        {menu.icon}
                        <span>{menu.name}</span>
                    </Link>
                ))}

                <button
                    disabled={isPending}
                    onClick={() => logout()}
                    className="flex items-center gap-3 px-3 py-2 rounded-md transition bg-red-500 hover:bg-red-600 w-full mt-4"
                >
                    <LogOut size={16} />
                    Logout
                </button>
            </nav>
        </aside>
    );

}

