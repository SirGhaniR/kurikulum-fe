import { destroyDailyExam, fetchDailyExam, storeDailyExam, updateDailyExam } from "@/services/dailyExamServices";
import { DailyExamPayload, DailyExamResponse, SuccessCallback } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useUpdateDailyExam = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation<DailyExamResponse, object, DailyExamPayload>({
        mutationFn: async (payload: DailyExamPayload) => {
            const response = await updateDailyExam(payload, payload?.id);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['daily_exam'] });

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

export const useDeleteDailyExam = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: number) => {
            const response = await destroyDailyExam(id);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['daily_exam'] });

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

export const useStoreDailyExam = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation<DailyExamResponse, object, DailyExamPayload>({
        mutationFn: async (payload) => {
            const response = await storeDailyExam(payload);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['daily_exam'] });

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

export const useFetchDailyExam = () => {
    return useQuery<DailyExamResponse>({
        queryKey: ["daily_exam"],
        queryFn: fetchDailyExam,
    });
};