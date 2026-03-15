import { destroyModule, fetchModules, storeModule, updateModule } from "@/services/cpServices";
import { ModuleSubmissionProps, ModulPropsResponse, SuccessCallback } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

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