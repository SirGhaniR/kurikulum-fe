import {
    destroycp,
    destroyLearningObjective,
    destroyLearningSession,
    destroyMaterial,
    destroyModule,
    destroySessionActivity,
    destroySessionAssesment,
    fetchModules,
    storeCp,
    storeLearningObjective,
    storeLearningSession,
    storeMaterial,
    storeModule,
    storeSessionActivity,
    storeSessionAssesment,
    updateCp,
    updateLearningObjective,
    updateLearningSession,
    updateLMaterial,
    updateModule,
    updateSessionActivity,
    updateSessionAssesment
} from "@/services/cpServices";
import {
    CpProps,
    LearningSessionProps,
    LearningObjectiveProps,
    MaterialsProps,
    ModuleSubmissionProps,
    ModulPropsResponse,
    SuccessCallback,
    ActivityProps
} from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useDestroyActivityAssesment = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const response = await destroySessionAssesment(id);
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

export const useUpdateActivityAssesment = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (variables: MaterialsProps) => {
            const response = await updateSessionAssesment(variables, variables?.id);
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

export const useStoreActivityAssesment = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: MaterialsProps) => {
            const response = await storeSessionAssesment(payload);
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

/**  CRUD ACTIVITY **/

export const useDestroyActivity = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const response = await destroySessionActivity(id);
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

export const useUpdateActivity = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (variables: ActivityProps) => {
            const response = await updateSessionActivity(variables, variables?.id);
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

export const useStoreActivity = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: ActivityProps) => {
            const response = await storeSessionActivity(payload);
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

/**  CRUD MATERIAL **/

export const useDestroyMaterial = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const response = await destroyMaterial(id);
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

export const useUpdateMaterial = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (variables: MaterialsProps) => {
            const response = await updateLMaterial(variables, variables?.id);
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

export const useStoreMaterial = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: MaterialsProps) => {
            const response = await storeMaterial(payload);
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

/** CRUD  LEARNING OBJECTIVE  **/

export const useDestroyLearningObjective = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const response = await destroyLearningObjective(id);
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

export const useUpdateLearningObjective = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (variables: LearningObjectiveProps) => {
            const response = await updateLearningObjective(variables, variables?.id);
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

export const useStoreLearningObjective = (onSuccessCallback?: SuccessCallback) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: LearningObjectiveProps) => {
            const response = await storeLearningObjective(payload);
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

/** CRUD  LEARNING SESSION **/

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


/** CRUD CP **/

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

/** CRUD MODULES **/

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