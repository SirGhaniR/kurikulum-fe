
import api from ".";

export const fetchSubjects = async () => {
    const data = await api.get("curricullum/teacher/subject");

    return data?.data;
};

export const storeSubjects = async (payload: any) => {
    const data = await api.post("curricullum/teacher/subject", payload);

    return data?.data;
};

export const updateSubjects = async (id: number, payload: any) => {
    const data = await api.put(`curricullum/teacher/subject/${id}`, payload);

    return data?.data;
};
