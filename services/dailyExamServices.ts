import api from ".";

export const giveScore = async (id: number, payload: any) => {
    const data = await api.put(`teacher/daily-exam/answer/correction/${id}`, payload);

    return data?.data;
}

export const fetchResultExamDetailByStudent = async (examId: number, studentId: number) => {
    const data = await api.get(`teacher/daily-exam/answer/participant/${examId}/${studentId}`);

    return data?.data?.data;
}


export const storeEndExam = async (payload: any) => {
    const data = await api.post(`teacher/daily-exam/finish/${payload}`);

    return data?.data;
};

export const storePlayExam = async (payload: any) => {
    const data = await api.post(`teacher/daily-exam/play/${payload}`);

    return data?.data;
};

export const storeQuestionMultipleChoiceDailyExam = async (payload: any) => {
    const data = await api.post("teacher/daily-exam/questions/multiple-choice", payload);

    return data?.data;
};

export const storeQuestionDailyExam = async (payload: any) => {
    const data = await api.post("teacher/daily-exam/questions", payload);

    return data?.data;
};

export const updateQuestionDailyExam = async (payload: any, id: string) => {
    const data = await api.put(`teacher/daily-exam/questions/${id}`, payload);

    return data?.data;
};

export const updateQuestionMultipleChoiceDailyExam = async (payload: any, id: string) => {
    const data = await api.put(`teacher/daily-exam/questions/multiple-choice/${id}`, payload);

    return data?.data;
};

export const destroyQuestionDailyExam = async (id: string) => {
    const data = await api.delete(`teacher/daily-exam/questions/${id}`);

    return data?.data;
};

export const fetchDailyExam = async () => {
    const data = await api.get("teacher/daily-exam");

    return data?.data;
};

export const fetchDetailDailyExam = async (id: number) => {
    const data = await api.get(`teacher/daily-exam/${id}`);

    return data?.data;
};

export const storeDailyExam = async (payload: any) => {
    const data = await api.post("teacher/daily-exam", payload);

    return data?.data;
};

export const updateDailyExam = async (payload: any, id: string) => {
    const data = await api.put(`teacher/daily-exam/${id}`, payload);

    return data?.data;
};

export const destroyDailyExam = async (id: number) => {
    const data = await api.delete(`teacher/daily-exam/${id}`);

    return data?.data;
};
