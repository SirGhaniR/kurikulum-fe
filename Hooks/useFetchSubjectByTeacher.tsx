import { useQuery } from "@tanstack/react-query";
import { fetchSubjectByTeacherAssign } from "../services/cpServices";

export const useFetchSubjectByTeacher = () => {
    return useQuery({
        queryKey: ["subject"],
        queryFn: fetchSubjectByTeacherAssign,
    });
}
