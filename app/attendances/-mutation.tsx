import { postAttendance } from "@/services/attendanceServices";
import { SuccessCallback } from "@/types";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useEffect } from "react";

export const useFetchAttendanceTeacher = (onSuccessCallback?: SuccessCallback) => {
    const mutation = useMutation({
        mutationKey: ["attendance-recap"],
        mutationFn: postAttendance,
        onSuccess: onSuccessCallback,
        onError: (error: unknown) => {
            const message = axios?.isAxiosError(error)
                ? error?.response?.data?.message
                : 'Terjadi kesalahan'
            return message
        },
    })

    useEffect(() => {
        mutation.mutate()
    }, [])

    return {
        ...mutation,
        refetch: mutation.mutate,
    };
};