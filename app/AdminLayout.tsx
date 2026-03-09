// import { Outlet } from "react-router-dom";
// import Sidebar from "../Components/Sidebar";
// import Topbar from "../Components/Topbar";
// import { useAuthStore } from "../Store/authStore";

import Sidebar from "@/components/Sidebar";

// import Topbar from "@/components/Topbar";

export default function AdminLayout({ children }: Readonly<{
    children: React.ReactNode;
}>) {
    // const { user } = useAuthStore();

    return (
        <div className="min-h-screen w-full bg-slate-50">
            {/* {user && <Sidebar user={user} />} */}
            <Sidebar />

            <div
                className="
            ml-[220px]
            flex flex-col
            min-h-screen
        "
            >
                {/* {user && <Topbar user={user} />} */}

                <main className="p-4 md:p-6 mt-16">
                    {children}
                </main>
            </div>
        </div>

    );
}
