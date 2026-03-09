import api from ".";

export const fetchSchedule = async () => {
    const data = await api.get("schedules");

    return data?.data;
};

export const storeSchedule = async (payload: any) => {
    const data = await api.post("curricullum/schedules", payload);

    return data?.data;
};
