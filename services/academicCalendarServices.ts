import api from ".";

export const fetchAcademicCalendarData = async () => {

    const data = await api.get("academic-calendar");

    return data?.data;
}

export const deleteAcademicCalendarData = async (id: string) => {
    const data = await api.delete(`academic-calendar/${id}`);
    return data?.data;
};


export const postAcademicCalendarData = async (payload: {
    description: string;
    start_date: string;
    end_date: string;
    type: string;
}) => {
    const data = await api.post("academic-calendar", payload);

    return data?.data;
};

export const updateAcademicCalendarData = async (id: string, payload: {
    description: string;
    start_date: string;
    end_date: string;
    type: string;
}) => {
    const data = await api.put(`academic-calendar/${id}`, payload);

    return data?.data;
}
