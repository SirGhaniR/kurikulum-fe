import api from ".";



export const storeDailyTestMultipleChoiceQuestionAnswer = async (
    payload: any
) => {
    const data = await api.post(`student/daily-exam/store-answer-multiple-choice`, payload);

    return data?.data;
}

export const storeDailyTestQuestionAnswer = async (
    payload: any
) => {
    const data = await api.post(`student/daily-exam/store-answer-essay`, payload);

    return data?.data;
}

export const refreshExamToRoom = async (dailyTestId: number,
    dailyTestQuestionId: number) => {
    const data = await api.get(`student/daily-exam/refresh/${dailyTestId}/${dailyTestQuestionId}`);

    return data?.data;
}

export const storeExamToRoom = async (payload: any) => {
    const data = await api.post("student/daily-exam/start", payload);

    return data?.data;
}

export const fetchListDailyExamForStudent = async () => {
    const data = await api.get("student/list-exam");

    return data?.data;
};
