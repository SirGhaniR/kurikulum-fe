
import api from ".";


export const fetchStudent = async () => {
    const data = await api.get("curricullum/student");

    return data?.data;
};

export const storeStudent = async (payload: any) => {
    const data = await api.post("curricullum/student", payload);

    return data?.data;
};

export const updateStudent = async (payload: any) => {
    const data = await api.put("curricullum/student", payload);

    return data?.data;
};
