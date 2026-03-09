import { ReactNode } from "react";

interface ListQuestion {
    id: number;
    question: string;
    type: string;
}

export interface DailyExamDataType {
    id: number;
    title: string;
    exam_type: string;
    duration_minutes: number,
    end_time: string,
    questions?: ListQuestion[],
    token: string;
}

export type ExamState = {
    dailyExamData: DailyExamDataType;
    setDailyExamData: (data: DailyExamDataType) => void;
    resetDailyExamData: () => void;
}

export type AuthState = {
    user: User | null;
    access_token: string | null;
    refresh_token: string | null;
    setAuth: (user: User, access_token: string, refresh_token: string) => void;
    logout: () => void;
};

export interface TypeStudentProps {
    id?: number;
    name: string;
    email: string;
    class_room_id: string;
    nis: string;
    nisn: string;
    class_of_year: string;
}

export interface TypeTeacherProps {
    id?: number;
    name: string;
    username: string;
    email: string;
    password: string;
    contact: string;
    address: string;
    contact_emergency: string;
}

export interface TypeProps {
    id: number;
    name: string;
    password?: string;
    username: string;
    email: string;
    address: string;
    contact: string;
    contact_emergency: string;
    teacher_detail?: {
        address: string;
        contact: string;
        contact_emergency?: string;
    }
    role: RoleType[]
}

export interface RoleType {
    id: number;
    name: string;
}

export type SuccessCallback = (data: any) => void;

export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    actionForm?: Function;
    className?: string
}

export type User = {
    id: number;
    name: string;
    username: string;
    role: Array<{
        id: number;
        name: string;
    }>;
};

export type LoginPayload = {
    username: string;
    password: string;
};

export type DashboardStat = {
    total_students: number;
    total_exams: number;
    active_participants: number;
    finished_participants: number;
};

export interface Exam {
    id: number;
    title: string;
    duration: number;
}

export interface Question {
    id: number;
    question_text: string;
}

export interface Student {
    id: number;
    name: string;
}

export interface Score {
    id: number;
    name: string;
    score: number;
    ranking: number;
}
