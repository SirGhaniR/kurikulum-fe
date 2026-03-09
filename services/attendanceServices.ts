
import api from ".";

export type AttendanceRecapCurriculumParams = {
    start_date: string;
    end_date: string;
};

type AttendanceRecapParams = {
    month: number;
    year: number;
};

export const fetchRecapAttendanceCurricullum = async (params: AttendanceRecapCurriculumParams) => {
    const { start_date, end_date } = params;

    const data = await api.get("curricullum/attendance-recap", {
        params: {
            start_date,
            end_date,
        },
    });

    return data?.data;
}

export const fetchRecapAttendance = async (params: AttendanceRecapParams) => {
    const { month, year } = params;

    const data = await api.get("teacher/attendance-report", {
        params: {
            month,
            year,
        },
    });

    return data?.data;
}

export const postStudentAttendance = async (payload: any) => {
    const data = await api.post("teacher/students-attendance", payload);

    return data?.data;
};

export const postAttendance = async () => {
    const data = await api.post("teacher/attendance");

    return data?.data;
};
