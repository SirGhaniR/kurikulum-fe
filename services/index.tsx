import axios from "axios";
import { useAuthStore } from "../Store/authStore";
import { BASE_URL } from "@/utils";

interface QueueItem {
    resolve: (value: string | null) => void;
    reject: (reason?: Error | unknown) => void;
}

let isRefreshing = false;
let failedQueue: QueueItem[] = [];

const processQueue = (error: Error | null, token: string | null = null) => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });

    failedQueue = [];
};


const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        "accept": "application/json",
        "Content-Type": "application/json",
    },
});

const apiUpload = axios.create({
    baseURL: BASE_URL,

});

api.interceptors.request.use((config) => {
    const storage = localStorage.getItem("cbt-auth-storage");
    const token = JSON.parse(storage!);
    if (token) {
        config.headers.Authorization = `Bearer ${token?.state?.access_token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 403) {
            const authStore = useAuthStore.getState();
            authStore.logout();
            return Promise.reject(error);
        }

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            const authStore = useAuthStore.getState();

            if (isRefreshing) {
                let rejectFn: (reason?: unknown) => void = () => { };
                return new Promise((resolve, reject) => {
                    rejectFn = reject;
                    failedQueue.push({ resolve, reject });
                })
                    .then((token) => {
                        originalRequest.headers.Authorization = "Bearer " + token;
                        return api(originalRequest);
                    })
                    .catch(rejectFn);
            }

            isRefreshing = true;

            try {
                const refreshToken = authStore.refresh_token;
                if (!refreshToken) throw new Error("No refresh token");

                const res = await axios.post("/api/auth/refresh", {
                    refresh_token: refreshToken,
                });

                const { access_token, refresh_token, user } = res.data;

                authStore.setAuth(user, access_token, refresh_token);

                processQueue(null, access_token);
                isRefreshing = false;

                originalRequest.headers.Authorization =
                    "Bearer " + access_token;

                return api(originalRequest);
            } catch (err) {
                processQueue(err as Error, null);
                isRefreshing = false;

                authStore.logout();
                return Promise.reject(err);
            }
        }

        return Promise.reject(error);
    }
);

apiUpload.interceptors.request.use((config) => {
    const storage = localStorage.getItem("cbt-auth-storage");
    const token = JSON.parse(storage!);
    if (token) {
        config.headers.Authorization = `Bearer ${token?.state?.access_token}`;
    }
    return config;
});

apiUpload.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 403) {
            const authStore = useAuthStore.getState();
            authStore.logout();
            return Promise.reject(error);
        }

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            const authStore = useAuthStore.getState();

            if (isRefreshing) {
                let rejectFn: (reason?: unknown) => void = () => { };
                return new Promise((resolve, reject) => {
                    rejectFn = reject;
                    failedQueue.push({ resolve, reject });
                })
                    .then((token) => {
                        originalRequest.headers.Authorization = "Bearer " + token;
                        return api(originalRequest);
                    })
                    .catch(rejectFn);
            }

            isRefreshing = true;

            try {
                const refreshToken = authStore.refresh_token;
                if (!refreshToken) throw new Error("No refresh token");

                const res = await axios.post("/api/auth/refresh", {
                    refresh_token: refreshToken,
                });

                const { access_token, refresh_token, user } = res.data;

                authStore.setAuth(user, access_token, refresh_token);

                processQueue(null, access_token);
                isRefreshing = false;

                originalRequest.headers.Authorization =
                    "Bearer " + access_token;

                return api(originalRequest);
            } catch (err) {
                processQueue(err as Error, null);
                isRefreshing = false;

                authStore.logout();
                return Promise.reject(err);
            }
        }

        return Promise.reject(error);
    }
);


export default api;
export { apiUpload };
