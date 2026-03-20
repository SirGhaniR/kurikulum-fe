import { fetchDailyExam, fetchDetailDailyExam, storeEndExam, storePlayExam } from "@/services/dailyExamServices";
import { fetchListDailyExamForStudent, refreshExamToRoom, storeDailyTestMultipleChoiceQuestionAnswer, storeDailyTestQuestionAnswer, storeExamToRoom } from "@/services/dailyExamServiceStudent";
import { dailyExamStore } from "@/Store/dailyExamStore";
import { DailyExamDataType, DailyExamDwetailsResponse, DailyExamResponse, SuccessCallback } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export interface StudentAnswer {
    daily_test_question_id: number;
    answer_text?: string;
    selected_option_id?: string;
}

export const useStoreDailyTestQuestionAnswer = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: AnswerPayload) => {
            const response = await storeDailyTestQuestionAnswer(payload);
            return response?.data;
        },

        onSuccess: (data: DailyExamDataType) => {
            queryClient.invalidateQueries({ queryKey: ['refresh_exam_room'] });

            if (onSuccessCallback) {
                onSuccessCallback(data);
            }

        },

        onError: (error?: {
            response?: {
                data?: {
                    message?: string
                }
            }
        }) => {
            return error?.response
        },

    });
}

export const usePlayExam = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation<unknown, Error, number>({
        mutationFn: async (payload: number) => {
            const response = await storePlayExam(payload);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['daily_exam'] });

            if (onSuccessCallback) {
                onSuccessCallback(data);
            }

        },


        onError: (error) => {
            if (axios.isAxiosError(error)) {
                return error.response
            }
        },

    });
}

export const useEndExam = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation<unknown, Error, number>({
        mutationFn: async (payload: number) => {
            const response = await storeEndExam(payload);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['daily_exam'] });

            if (onSuccessCallback) {
                onSuccessCallback(data);
            }

        },


        onError: (error) => {
            if (axios.isAxiosError(error)) {
                return error.response
            }
        },

    });
}

export interface AnswerPayload {
    daily_test_id: number;
    daily_test_question_id: number;
    answer_text?: string;
    selected_option_id?: string;
    token?: string;
}

export const useStoreExamToRoom = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();
    const { setDailyExamData } = dailyExamStore();

    return useMutation({
        mutationFn: async (payload: { token: string }) => {
            const response = await storeExamToRoom(payload);
            return response?.data;
        },

        onSuccess: (data: DailyExamDataType) => {
            setDailyExamData(data)
            queryClient.invalidateQueries({ queryKey: ['participants'] });

            if (onSuccessCallback) {
                onSuccessCallback(data);
            }

        },

        onError: (error?: {
            response?: {
                data?: {
                    message?: string
                }
            }
        }) => {
            return error?.response
        },

    });
}

export const useStoreDailyTestQuestionAnswerMultipleChoice = (handleSubmitMutipleChice: () => void) => {
    const queryClient = useQueryClient();

    return useMutation<AnswerPayload, Error, AnswerPayload>({
        mutationFn: async (payload) => {
            const response = await storeDailyTestMultipleChoiceQuestionAnswer(payload);
            return response?.data;
        },

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['refresh_exam_room'] });
        },

        onError: (error: Error) => {
            console.error('Error submitting answer:', error);
        },

    });
}

export const useRefreshExamToRoom = (
    dailyTestId: number | undefined,
    dailyTestQuestionId: number | undefined
) => {
    return useQuery<{ data: StudentAnswer[]; token: string }>({
        queryKey: ["refresh_exam_room", dailyTestId,
            dailyTestQuestionId,],
        queryFn: () =>
            refreshExamToRoom(
                dailyTestId as number,
                dailyTestQuestionId as number
            ),
        enabled: !!dailyTestId && !!dailyTestQuestionId,
        refetchOnWindowFocus: false,
    });
}

export const useFetchListExamForStudent = () => {
    return useQuery({
        queryKey: ["list_exam_for_student"],
        queryFn: fetchListDailyExamForStudent,
    });
};


export const useFetchDailyExam = () => {
    return useQuery<DailyExamResponse>({
        queryKey: ["daily_exam"],
        queryFn: fetchDailyExam,
    });
};

export const useFetchDailyDetailExam = (id: number | null | undefined) => {
    return useQuery<DailyExamDwetailsResponse>({
        queryKey: ["daily_exam_detail", id],
        queryFn: () => fetchDetailDailyExam(id as number),
        enabled: !!id,
    });
};