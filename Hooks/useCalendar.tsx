import {
    deleteAcademicCalendarData,
    fetchAcademicCalendarData,
    postAcademicCalendarData,
    updateAcademicCalendarData
} from "@/services/academicCalendarServices";
import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

/**
 * Type definition for academic calendar event payload
 */
export interface AcademicCalendarPayload {
    description: string;
    start_date: string;
    end_date: string;
    type: string;
}

/**
 * Type definition for academic calendar API response
 */
export interface AcademicCalendarEvent {
    id: string;
    description: string;
    start_date: string;
    end_date: string;
    type: string;
    created_at?: string;
    updated_at?: string;
}

/**
 * Type definition for API error response
 */
export interface ApiError {
    response?: {
        data?: {
            message?: string;
            errors?: Record<string, string[]>;
        };
        status?: number;
    };
    message?: string;
}

/**
 * Callback type for successful mutation
 */
type OnSuccessCallback<TData, TVariables> = (
    data: TData,
    variables: TVariables
) => void;

/**
 * Callback type for failed mutation
 */
type OnErrorCallback<TError, TVariables> = (
    error: TError,
    variables: TVariables
) => void;

/**
 * Callback type for settled mutation (always runs)
 */
type OnSettledCallback<TData, TError, TVariables> = (
    data: TData | undefined,
    error: TError | null,
    variables: TVariables
) => void;

/**
 * Options for creating academic calendar events
 */
export interface UseCreateAcademicCalendarEventOptions {
    onSuccess?: OnSuccessCallback<AcademicCalendarEvent, AcademicCalendarPayload>;
    onError?: OnErrorCallback<ApiError, AcademicCalendarPayload>;
    onSettled?: OnSettledCallback<AcademicCalendarEvent, ApiError, AcademicCalendarPayload>;
    retry?: number | false;
}

/**
 * Callback type for successful delete mutation
 */
type OnDeleteSuccessCallback<TVariables> = (
    variables: TVariables
) => void;

/**
 * Callback type for failed delete mutation
 */
type OnDeleteErrorCallback<TVariables> = (
    error: ApiError,
    variables: TVariables
) => void;

/**
 * Callback type for settled delete mutation
 */
type OnDeleteSettledCallback<TVariables> = (
    error: ApiError | null,
    variables: TVariables
) => void;

/**
 * Options for deleting academic calendar events
 */
export interface UseDeleteAcademicCalendarEventOptions {
    onSuccess?: OnDeleteSuccessCallback<string>;
    onError?: OnDeleteErrorCallback<string>;
    onSettled?: OnDeleteSettledCallback<string>;
    retry?: number | false;
}

/**
 * Helper function to cast and extract API error message
 */
const getErrorMessage = (error: unknown): string => {
    if (error && typeof error === 'object' && 'response' in error) {
        const apiError = error as ApiError;
        return apiError.response?.data?.message || apiError.message || 'Unknown error occurred';
    }
    if (error instanceof Error) {
        return error.message;
    }
    return 'Unknown error occurred';
};

/**
 * Custom hook for fetching academic calendar data
 * 
 * @returns Query result with academic calendar events
 * 
 * @example
 * const { data, isLoading, error } = useFetchAcademicCalendar();
 */
export const useFetchAcademicCalendar = () => {
    return useQuery({
        queryKey: ["academic_calendar"],
        queryFn: fetchAcademicCalendarData,
        staleTime: 5 * 60 * 1000, // Cache data for 5 minutes
        retry: 2, // Retry failed requests twice
    });
};

/**
 * Custom hook for creating academic calendar events
 * 
 * @param options - Optional mutation options for callbacks
 * @returns Mutation object with mutate, mutateAsync, and state
 * 
 * @example
 * const createEvent = useCreateAcademicCalendarEvent({
 *     onSuccess: (data) => {
 *         console.log('Event created:', data);
 *     },
 *     onError: (error) => {
 *         console.error('Failed to create event:', error);
 *     }
 * });
 * 
 * // Call the mutation
 * createEvent.mutate({ title: 'Exam', start_date: '2024-01-01', end_date: '2024-01-02', type: 'exam' });
 */
export const useCreateAcademicCalendarEvent = (
    options?: UseCreateAcademicCalendarEventOptions
) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: AcademicCalendarPayload) => {
            const response = await postAcademicCalendarData(payload);
            return response;
        },

        // Invalidate queries on successful mutation to refetch data
        onSuccess: (data, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["academic_calendar"]
            });

            // Call custom onSuccess callback if provided
            options?.onSuccess?.(data, variables);
        },

        // Handle errors with proper typing and logging
        onError: (error, variables) => {
            // Log error for debugging purposes
            console.error("Failed to create academic calendar event:", {
                error: getErrorMessage(error),
                payload: variables,
            });

            // Cast error to ApiError type for callback
            const typedError = error as ApiError;
            options?.onError?.(typedError, variables);
        },

        // Always run onSettled callback if provided
        onSettled: (data, error, variables) => {
            // Cast error to ApiError | null type
            const typedError = error as ApiError | null;
            options?.onSettled?.(data, typedError, variables);
        },

        // Retry configuration for better reliability
        retry: options?.retry ?? 2,
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),

        // Mutation key for debugging and caching
        mutationKey: ["create_academic_calendar_event"],
    });
};



export const useUpdateAcademicCalendarEvent = (options?: UseDeleteAcademicCalendarEventOptions) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: { id: string; data: AcademicCalendarPayload }) => {
            const response = await updateAcademicCalendarData(payload.id, payload);
            return response;
        },

        onSuccess: (data, _variables) => {
            queryClient.invalidateQueries({
                queryKey: ["academic_calendar"]
            });

            // Call custom onSuccess callback if provided
            options?.onSuccess?.(_variables);
        },
        onError: (error, variables) => {
            console.error("Failed to delete academic calendar event:", {
                error: getErrorMessage(error),
                id: variables,
            });

            const typedError = error as ApiError;
            options?.onError?.(typedError, variables);
        },
        onSettled: (data, error, variables) => {
            const typedError = error as ApiError | null;
            options?.onSettled?.(typedError, variables);
        },
        retry: options?.retry ?? 2,
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
        mutationKey: ["delete_academic_calendar_event"],
    });
};

export const useDeleteAcademicCalendarEvent = (options?: UseDeleteAcademicCalendarEventOptions) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {

            const response = await deleteAcademicCalendarData(id);
            return response;
        },
        onSuccess: (data, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["academic_calendar"]
            });

            // Call custom onSuccess callback if provided
            options?.onSuccess?.(variables);
        },
        onError: (error, variables) => {
            console.error("Failed to delete academic calendar event:", {
                error: getErrorMessage(error),
                id: variables,
            });

            const typedError = error as ApiError;
            options?.onError?.(typedError, variables);
        },
        onSettled: (data, error, variables) => {
            const typedError = error as ApiError | null;
            options?.onSettled?.(typedError, variables);
        },
        retry: options?.retry ?? 2,
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
        mutationKey: ["delete_academic_calendar_event"],
    });
};