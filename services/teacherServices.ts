import api from ".";

export const fetchTeachers = async () => {
    const data = await api.get("curricullum/teacher");

    return data?.data;
};


export const storeTeacher = async (payload: any) => {
    const data = await api.post("curricullum/teacher", payload);

    return data;
}
