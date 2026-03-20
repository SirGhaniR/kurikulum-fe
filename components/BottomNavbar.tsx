import { Home, LogOut, RefreshCcw } from "lucide-react";
import { useRouter } from "next/navigation";

type NavItem = {
    label: string;
    icon: React.ReactNode;
};

const navItems: NavItem[] = [
    {
        label: "Home",
        icon: <Home size={20} />,
    },
    {
        label: "Refresh",
        icon: <RefreshCcw size={20} />,
    },
    {
        label: "Logout",
        icon: <LogOut size={20} />,
    },
];

export default function BottomNavbar() {
    const router = useRouter()

    const refreshPage = () => router.refresh()

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200">
            <ul className="flex justify-around items-center h-14">
                {navItems.map((item) => (
                    <li key={item.label} className="flex">
                        <button
                            onClick={() => {
                                if (item?.label === "Refresh") {
                                    refreshPage()
                                    return
                                }
                                if (item?.label === "Logout") {
                                    console.log(`Logout`)
                                    return
                                }
                            }}
                            className={`flex flex-col items-center justify-center gap-1 text-xs transition "text-slate-500 hover:text-slate-700"}`}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
}