import { fetchSchedule } from "@/services/scheduleServices";
import { useQuery } from "@tanstack/react-query";

export const useScheduleForTeacherOnly = () => {
    return useQuery({
        queryKey: ["schedule"],
        queryFn: () => fetchSchedule()
    });
};