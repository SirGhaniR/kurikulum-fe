"use client"

import { useMemo, useState } from "react";
import { Menu, X, LogOut, PersonStanding, UserPen } from "lucide-react";
import { menus, teacherMenus } from "@/utils";
import { User } from "@/types";
import Link from "next/link";

export default function Topbar({ user }: { user: User }) {
    const [open, setOpen] = useState(false);
    // const nav = useNavigate();

    const logout = () => {
        localStorage.removeItem("admin_token");
        // nav("/");
    };

    const role = useMemo(() => {
        if (!user?.role?.length) return null;
        return user.role[0].name.toLowerCase();
    }, [user]);

    const sidebarMenus = useMemo(() => {
        if (role === "teacher") return teacherMenus;
        if (role === "curriculum") return menus;
        return menus; // default: curricullum / admin
    }, [role]);

    return (
        <>
            <header className="fixed w-full bg-white border-b border-slate-200 px-4 md:px-6 py-3 flex items-center justify-between ">
                {/* Left */}
                <div className="flex items-center gap-3">
                    {/* Hamburger (Mobile Only) */}
                    <button
                        onClick={() => setOpen(true)}
                        className="md:hidden text-slate-700"
                    >
                        <Menu size={22} />
                    </button>

                    <h1 className="text-lg md:text-xl font-semibold text-slate-800">
                        PI School Curriculum Managament System
                    </h1>
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                        <PersonStanding size={16} />
                        <span>{user && user?.name}</span>
                    </div>

                    <button
                        onClick={logout}
                        className="flex items-center gap-2 text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded"
                    >
                        <LogOut size={16} />
                        Logout
                    </button>
                </div>
            </header>

            {open && (
                <div className="fixed inset-0 z-50 bg-black/40 md:hidden">
                    <div className="w-64 h-full bg-white shadow-lg p-4">
                        {/* Header drawer */}
                        <div className="flex justify-end mb-6">
                            <button onClick={() => setOpen(false)}>
                                <X size={22} />
                            </button>
                        </div>

                        {/* User info */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
                                <UserPen size={18} />
                            </div>
                            <div>
                                <div className="text-sm font-medium">{user && user?.name}</div>
                                <div className="text-xs text-slate-500">{user && user?.role[0]?.name}</div>
                            </div>
                        </div>

                        {/* Menu */}
                        {sidebarMenus.map((menu) => (
                            <Link
                                key={menu.path}
                                href={menu.path}
                                className={`w-full flex items-center justify-center gap-2 text-sm bg-gray-200 hover:bg-red-600 text-dark px-3 py-2 rounded mb-3`}
                            >
                                {menu.icon}
                                <span className="mt-1">{menu.name}</span>
                            </Link>
                        ))}

                        {/* Actions */}
                        <button
                            onClick={logout}
                            className="w-full flex items-center justify-center gap-2 text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded"
                        >
                            <LogOut size={16} />
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
