import { ReactNode } from "react";

export interface OptionValue {
    id: number;
    label: string;
    option_label: string;
}

export interface Question {
    id: number;
    order_index: number;
    answered: boolean;
    question_text: string;
    daily_test_id: number;
    question_type: string;
    options?: OptionValue[];
    token?: string;
}

export interface ChoiceOption {
    id: string | number;
    label: string; // A, B, C, D, dst
    content: string; // HTML dari Jodit
}

export interface QuestionChoiceProps {
    options: ChoiceOption[];
    value?: string | number;
    onChange: (value: string | number) => void;
}

export interface StudentItem {
    id: number;
    student: {
        nisn: string;
        nis: string;
        class_room: {
            name: string
        };
    }
    name: string;
}

export interface StudentTableProps {
    list: StudentItem[];
    onEdit: (item: StudentItem) => void;
    onDelete: (id: number) => void;
}


export interface CPtypeProps {
    id?: number;
    code?: string;
    description?: string;
    grade?: string;
    subject?:
    {
        id?: number;
        name?: string;
        code?: string;
        description?: string;
    }
    teacher:
    {
        id: number;
        name: string;
    },
}

export interface ModuleSubmissionProps {
    id: number;
    phase: string;
    subject_id: number;
    title: string;
    meeting_range: number;
    total_hours: number;
    sub_subject_name: string;
    consentrasion: string;
    prerequisite: string;
    class_room_id: number;
    class: string;
    subject: string;
}

export interface MaterialsProps {
    id: number;
    learning_session_id: number;
    description: string;
}

export interface ActivityProps {
    id: number;
    learning_session_id: number;
    activity_type: string;
    description: string;
}

export interface LearningObjectiveProps {
    id: number;
    learning_session_id: number;
    description: string;
}

export interface LearningSessionProps {
    id: number;
    module_id: number;
    duration: number;
    title: string;
    atp?: LearningObjectiveProps[],
    materials?: MaterialsProps[],
    activity?: ActivityProps[],
    assesment?: LearningObjectiveProps[],
}

export interface LearningSessionResponse {
    data: LearningSessionProps[]
}

export interface CpProps {
    id: number;
    module_id: number;
    description: string;
}

export interface ModulPropsResponse {
    data: ModulProps[]
}

export interface ModulProps {
    class_room: {
        id: number;
        name: string;
    },
    consentrasion: string;
    sub_subject_name: string;
    class_room_id: number;
    id: number;
    meeting_range: number;
    phase: string;
    prerequisite?: string;
    school_name: string;
    subject: {
        code: string;
        description: string;
        name: string;
    };
    name: string;
    subject_id: number;
    teacher: {
        email: string;
        id: number
        name: string;
        username: string;
    }
    title: string;
    total_hours: number;
    user_id: number;
    cp: CpProps[],
    sesi?: LearningSessionProps[],
}

export interface CPResponse {
    data: CPtypeProps[];
}

export interface SubjectClassAssign {
    id: number;
    subject_id: number;
    subject: {
        id: number;
        name: string;
        code: string;
    },
    class: {
        id: number;
        name: string;
    }
}


interface ListQuestion {
    id: number;
    question_text: string;
    type: string;
    options?: {
        id: number;
        option: string;
        label: string;
        option_label: string;
        is_correct: string;
    }[];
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
    user: TypeProps | null;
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
    // contact: string;
    // contact_emergency: string;
    // teacher_detail?: {
    //     address: string;
    //     contact: string;
    //     contact_emergency?: string;
    // }
    role: RoleType[]
}

export interface RoleType {
    id: number;
    name: string;
}

export type SuccessCallback = (data: unknown) => void;

export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    actionForm?: void | (() => void);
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


export interface UploadImagePayload {
    id: number;
    name: string;
    path_url: File | null | string
}

export interface PayloadDetail {
    title?: string;
    started_at?: string;
    ended_at?: string;
    studentId: number | string;
    examId: number | string;
}

export interface UploadImageResultPayload {
    id: number;
    name: string;
    path_url: string,
    teacher?: string;
}

export interface DailyExamListForStudentProps {
    id: number;
    title: string;
    status?: string;
    exam_type: string;
    subject: string;
    code: string;
    class_room: string;
    started_at: string;
    ended_at: string;
    daily_test_questions: number;
}

export interface DailyDetailExamProps {
    data: DailyExamListProps;
}

export interface DailyExamListProps {
    id?: number | string;
    status?: string;
    subject_id: number;
    title: string;
    class_room_id: number;
    duration_minutes: number;
    exam_type: string;
    token?: string;
    started_at: string;
    ended_at: string;
    class_room?: {
        id: number;
        name: string;
    };
    subject?: {
        id: number;
        name: string;
        code: string;
    };
    teacher?: {
        id: number;
        name: string;
    }
    start_time?: string;
    end_time?: string;
    teacher_name?: string;
    daily_test_questions?: {
        daily_test_question_answear_student?: {
            id?: number;
            answer_text?: string;
            is_correct?: string | number;
            score?: number;
            selected_option_id?: number | string;
        };
        id: number;
        question_text: string;
        question_type: string;
        score_weight: number;
        daily_test_question_option?: {
            id?: number;
            option?: string;
            label?: string;
            option_label?: string;
            is_correct?: string;
        }[]
    }[];
    participants?: {
        id: number;
        name?: string;
        participan_answers?: {
            id?: number;
            daily_test_id?: number;
            daily_test_question_id?: number;
            participan_answers?: ParticapanAnswer[];
        }[]
    }[]
}

export interface ParticapanAnswer {
    id?: number;
    answer_text?: string;
    is_correct?: string;
    score?: number;
    question?: {
        id?: number;
        question_text?: string;
        score_weight?: number;
    }
}


export interface DailyExamDwetailsResponse {
    data: DailyExamListProps
}

export interface DailyExamResponse {
    data: DailyExamListProps[]
}

export interface DailyExamPayload {
    id: string;
    subject_id: number;
    title: string;
    class_room_id: number;
    duration_minutes: number;
    exam_type: string;
    started_at: string;
    ended_at: string;
}

export interface DailyExamCorrectionPayload {
    id: number;
    number_of_question: number;
    question_text: string;
    question_type: string;
    score_weight: number;
    is_correct: boolean;
    score: number;
    answer_text: string;
    selected_option_id: number | string | null;
}

export interface DailyExamQuestionPayload {
    id?: number;
    daily_test_id?: number | string;
    question_text: string;
    question_type?: string;
    score_weight?: number;
    options?: {
        id?: number;
        option_label?: string;
        option_text?: string;
        is_correct?: string;
    }[];
}
