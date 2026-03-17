import api from ".";

export const fetchSubjectByTeacherAssign = async () => {
    const data = await api.get("teacher/subject");

    return data?.data;
};

export const fetchModules = async () => {
    const data = await api.get("teacher/module");

    return data?.data;
};

export const destroyModule = async (id: string) => {
    const data = await api.delete(`teacher/module/${id}`);

    return data?.data;
};

export const updateModule = async (payload: unknown, id: number) => {
    const data = await api.put(`teacher/module/${id}`, payload);

    return data?.data;
};

export const storeModule = async (payload: unknown) => {
    const data = await api.post("teacher/module", payload);

    return data?.data;
};

export const fetchCp = async () => {
    const data = await api.get("teacher/cp");

    return data?.data;
};

export const storeCp = async (payload: unknown) => {
    const data = await api.post("teacher/cp", payload);

    return data?.data;
};

export const updateCp = async (payload: unknown, id: number) => {
    const data = await api.put(`teacher/cp/${id}`, payload);

    return data?.data;
};

export const destroycp = async (id: string) => {
    const data = await api.delete(`teacher/cp/${id}`);

    return data?.data;
};

export const storeLearningSession = async (payload: unknown) => {
    const data = await api.post("teacher/learning-session", payload);

    return data?.data;
};

export const updateLearningSession = async (payload: unknown, id: number) => {
    const data = await api.put(`teacher/learning-session/${id}`, payload);

    return data?.data;
};

export const destroyLearningSession = async (id: string) => {
    const data = await api.delete(`teacher/learning-session/${id}`);

    return data?.data;
};

export const storeLearningObjective = async (payload: unknown) => {
    const data = await api.post("teacher/learning-objective", payload);

    return data?.data;
};

export const updateLearningObjective = async (payload: unknown, id: number) => {
    const data = await api.put(`teacher/learning-objective/${id}`, payload);

    return data?.data;
};

export const destroyLearningObjective = async (id: string) => {
    const data = await api.delete(`teacher/learning-objective/${id}`);

    return data?.data;
};

export const storeMaterial = async (payload: unknown) => {
    const data = await api.post("teacher/materials", payload);

    return data?.data;
};

export const updateLMaterial = async (payload: unknown, id: number) => {
    const data = await api.put(`teacher/materials/${id}`, payload);

    return data?.data;
};

export const destroyMaterial = async (id: string) => {
    const data = await api.delete(`teacher/materials/${id}`);

    return data?.data;
};

export const storeSessionActivity = async (payload: unknown) => {
    const data = await api.post("teacher/session-activity", payload);

    return data?.data;
};

export const updateSessionActivity = async (payload: unknown, id: number) => {
    const data = await api.put(`teacher/session-activity/${id}`, payload);

    return data?.data;
};

export const destroySessionActivity = async (id: string) => {
    const data = await api.delete(`teacher/session-activity/${id}`);

    return data?.data;
};

export const storeSessionAssesment = async (payload: unknown) => {
    const data = await api.post("teacher/session-assesment", payload);

    return data?.data;
};

export const updateSessionAssesment = async (payload: unknown, id: number) => {
    const data = await api.put(`teacher/session-assesment/${id}`, payload);

    return data?.data;
};

export const destroySessionAssesment = async (id: string) => {
    const data = await api.delete(`teacher/session-assesment/${id}`);

    return data?.data;
};
