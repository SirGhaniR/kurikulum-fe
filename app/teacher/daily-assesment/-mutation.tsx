import {
    destroyDailyExam,
    destroyQuestionDailyExam,
    fetchDailyExam,
    fetchDetailDailyExam,
    fetchResultExamDetailByStudent,
    giveScore,
    storeDailyExam,
    storeQuestionDailyExam,
    storeQuestionMultipleChoiceDailyExam,
    updateDailyExam,
    updateQuestionDailyExam,
    updateQuestionMultipleChoiceDailyExam
} from "@/services/dailyExamServices";
import { fetchUploadImages, uploadImageStore } from "@/services/uploadImageQuestionServices";
import {
    DailyExamDwetailsResponse,
    DailyExamListProps,
    DailyExamPayload,
    DailyExamQuestionPayload,
    DailyExamResponse,
    SuccessCallback,
    DailyExamCorrectionPayload
} from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useCorrectionTheExam = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation<DailyExamResponse, object, DailyExamCorrectionPayload>({
        mutationFn: async (payload: DailyExamCorrectionPayload) => {
            const response = await giveScore(Number(payload.id), payload);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['daily_exam_result_detail'] });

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

export const useFetchResultExamDetailByStudent = (examId: number, studentId: number) => {
    return useQuery<DailyExamListProps>({
        queryKey: ["daily_exam_result_detail", examId, studentId],
        queryFn: () => fetchResultExamDetailByStudent(examId, studentId),
        enabled: !!examId && !!studentId,
    });
}

export const useFetchUploadImage = () => {
    return useQuery({
        queryKey: ["upload_image"],
        queryFn: fetchUploadImages,
    });
};

export const useStoreUploadImage = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation<void, object, FormData>({
        mutationFn: async (payload) => {
            const response = await uploadImageStore(payload)
            return response.data
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['upload_image'] });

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

/** Question Daily Exam Mutations */

export const useUpdateQuestionDailyExam = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation<DailyExamResponse, object, DailyExamQuestionPayload>({
        mutationFn: async (payload: DailyExamQuestionPayload) => {
            const response = await updateQuestionDailyExam(payload, String(payload?.id));
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['daily_exam_detail'] });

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

export const useDeleteQuestionDailyExam = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const response = await destroyQuestionDailyExam(id);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['daily_exam_detail'] });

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


export const useUpdateQuestionMultipleDailyExam = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation<DailyExamResponse, object, DailyExamQuestionPayload>({
        mutationFn: async (payload: DailyExamQuestionPayload) => {
            const response = await updateQuestionMultipleChoiceDailyExam(payload, String(payload?.id));
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['daily_exam_detail'] });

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

export const useStoreQuestionDailyExam = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation<DailyExamResponse, object, DailyExamQuestionPayload>({
        mutationFn: async (payload) => {
            const response = await storeQuestionDailyExam(payload);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['daily_exam_detail'] });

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

export const useStoreQuestionMultipleChoiceDailyExam = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation<DailyExamResponse, object, DailyExamQuestionPayload>({
        mutationFn: async (payload) => {
            const response = await storeQuestionMultipleChoiceDailyExam(payload);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['daily_exam_detail'] });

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

/** Exam Mutations */

export const useFetchDailyDetailExam = (id: number) => {
    return useQuery<DailyExamDwetailsResponse>({
        queryKey: ["daily_exam_detail", id],
        queryFn: () => fetchDetailDailyExam(id),
        enabled: !!id,
    });
};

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