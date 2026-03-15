import {
    destroycp,
    destroyLearningSession,
    destroyModule,
    fetchModules,
    storeCp,
    storeLearningSession,
    storeModule, updateCp,
    updateLearningSession,
    updateModule
} from "@/services/cpServices";
import { CpProps, LearningSessionProps, ModuleSubmissionProps, ModulPropsResponse, SuccessCallback } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useDestroyLearningSession = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const response = await destroyLearningSession(id);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['modules'] });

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

export const useUpdateLearningSession = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (variables: LearningSessionProps) => {
            const response = await updateLearningSession(variables, variables?.id);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['modules'] });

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

export const useStoreLearningSession = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation<unknown, unknown, LearningSessionProps>({
        mutationFn: async (payload: LearningSessionProps) => {
            const response = await storeLearningSession(payload);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['modules'] });

            if (onSuccessCallback) {
                onSuccessCallback(data);
            }

        },

        onError: (error: unknown) => {
            const axiosError = error as { response?: { data?: { message?: string } } };
            return axiosError?.response?.data;
        },

    });
}


/** 
 * * CRUD
 * ** CP
 * ***
 **/

export const useDestroyCp = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const response = await destroycp(id);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['modules'] });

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

export const useUpdateCp = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (variables: CpProps) => {
            const response = await updateCp(variables, variables?.id);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['modules'] });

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

export const useStoreCp = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation<CpProps, Error, CpProps>({
        mutationFn: async (payload: CpProps) => {
            const response = await storeCp(payload);
            return response?.data;
        },

        onSuccess: (data,) => {
            queryClient.invalidateQueries({ queryKey: ['modules'] });

            if (onSuccessCallback) {
                onSuccessCallback(data);
            }

        },

        onError: (error: Error) => {
            return error;
        },

    });
}

/** 
 * *CRUD
 * **MODULES
 * ***
 **/

export const useUpdateModules = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (variables: ModuleSubmissionProps) => {
            const response = await updateModule(variables, variables?.id);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['modules'] });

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

export const useDestroyModules = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id?: number | string) => {
            if (id === undefined) {
                throw new Error('ID is required');
            }
            const response = await destroyModule(String(id));
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['modules'] });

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

export const useStoreModules = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: ModuleSubmissionProps) => {
            const response = await storeModule(payload);
            return response?.data;
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['modules'] });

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

export const useFetchModules = () => {
    return useQuery<ModulPropsResponse>({
        queryKey: ["modules"],
        queryFn: fetchModules,
    });
};