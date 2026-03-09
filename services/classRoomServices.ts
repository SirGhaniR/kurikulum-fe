
import api from ".";

export const fetchClassRoom = async () => {
    const data = await api.get("curricullum/teacher/class-room");

    return data?.data;
};

export const storeClassRoom = async (payload: any) => {
    const data = await api.post("curricullum/teacher/class-room", payload);

    return data?.data;
};

export const updateClassRoom = async (id: number, payload: any) => {
    const data = await api.put(`curricullum/teacher/class-room/${id}`, payload);

    return data?.data;
};

export const destroyClassRoom = async (id: number) => {
    const data = await api.delete(`curricullum/teacher/class-room/${id}`);

    return data?.data;
};
