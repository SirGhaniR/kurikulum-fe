import {
    Home,
    FileText,
    Calendar,
    Users,
    QrCode,
    BookAudio,
    Building2,
} from "lucide-react";

export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

export function fortmatTime(ms: number) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
        hours,
        minutes,
        seconds,
    };
}

export const menus = [
    { name: "Dashboard", path: "/dashboard", icon: <Home size={20} /> },
    { name: "Absensi", path: "/attendances", icon: <QrCode size={20} /> },
    { name: "Jadwal Pelajaran", path: "/schedules", icon: <Calendar size={20} /> },
    { name: "Siswa", path: "/students", icon: <Users size={20} /> },
    { name: "Kelas", path: "/class-room", icon: <Building2 size={20} /> },
    // { name: "Sesi", path: "/sessions", icon: <Calendar size={20} /> },
    // { name: "Guru", path: "/teachers", icon: <GraduationCap size={20} /> },
    // { name: "Monitoring", path: "/monitoring", icon: <Activity size={20} /> },
    // { name: "Nilai", path: "/scores", icon: <BarChart2 size={20} /> },
];

export const teacherMenus = [
    { name: "Dashboard", path: "/dashboard", icon: <Home size={20} /> },
    { name: "Absensi", path: "/attendances", icon: <QrCode size={20} /> },
    { name: "Jadwal Pelajaran", path: "/schedules", icon: <Calendar size={20} /> },
    { name: "Modul Ajar", path: "/cp-atp", icon: <BookAudio size={20} /> },
    { name: "Ulangan Harian", path: "/teacher/daily-assesment", icon: <FileText size={20} /> },
];

export const schoolYear = [
    {
        value: `${new Date().getFullYear() - 1}/${new Date().getFullYear()}`,
        label: `${new Date().getFullYear() - 1}/${new Date().getFullYear()}`,
    },
    {
        value: `${new Date().getFullYear()}/${new Date().getFullYear() + 1}`,
        label: `${new Date().getFullYear()}/${new Date().getFullYear() + 1}`,
    },
    {
        value: `${new Date().getFullYear() + 1}/${new Date().getFullYear() + 2}`,
        label: `${new Date().getFullYear() + 1}/${new Date().getFullYear() + 2}`,
    },
]

export const dayHelper: Record<string, string> = {
    "monday": "Senin",
    "tuesday": "Selasa",
    "wednesday": "Rabu",
    "thursday": "Kamis",
    "friday": "Jumat",
    "saturday": "Sabtu"
}

export const dayLabel: unknown = [
    {
        value: "senin",
        label: "Senin"
    },
    {
        value: "selasa",
        label: "Selasa"
    },
    {
        value: "rabu",
        label: "Rabu"
    },
    {
        value: "kamis",
        label: "Kamis"
    },
    {
        value: "jumat",
        label: "Jumat"
    },
    {
        value: "sabtu",
        label: "Sabtu"
    },
]

type Schedule = {
    id: number;
    subject: { name: string, id: number; code: string };
    class: { name: string; id: number };
};

export function getDistinctClassSubject(data: Schedule[]) {
    const map = new Map();

    data.forEach((item, index) => {
        const key = `${item.class.name}-${item.class.id}-${item.subject.name}-${item.subject.id}-${item.subject.code}`;

        if (!map.has(key)) {
            map.set(key, {
                id: index,
                class: item.class.name,
                subject: item.subject.name,
                subject_id: item.subject.id,
                class_id: item.class.id,
                code: item.subject.code,
            });
        }
    });

    return Array.from(map.values());
}
