import { fetchDailyExam, fetchDetailDailyExam } from "@/services/dailyExamServices";
import { DailyExamDwetailsResponse, DailyExamResponse } from "@/types";
import { useQuery } from "@tanstack/react-query";

export const useFetchDailyExam = () => {
    return useQuery<DailyExamResponse>({
        queryKey: ["daily_exam"],
        queryFn: fetchDailyExam,
    });
};

export const useFetchDailyDetailExam = (id: number) => {
    return useQuery<DailyExamDwetailsResponse>({
        queryKey: ["daily_exam_detail", id],
        queryFn: () => fetchDetailDailyExam(id),
        enabled: !!id,
    });
};