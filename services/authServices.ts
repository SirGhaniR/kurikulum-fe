import api from ".";
import { LoginPayload } from "../types";

export const loginRequest = async (payload: LoginPayload) => {
    const data = await api.post("auth/login", payload);

    return data;
};

export const logoutRequest = async () => {
    return await api.post("auth/logout");
};
