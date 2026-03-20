import { fetchClassRoom } from "@/services/classRoomServices";
import { fetchStudent } from "@/services/studentServices";
import { useQuery } from "@tanstack/react-query";

export const useStudent = () => {
    return useQuery({
        queryKey: ["student"],
        queryFn: fetchStudent,
    });
};

export const useClassRoom = () => {
    return useQuery({
        queryKey: ["classRoom"],
        queryFn: fetchClassRoom,
    });
};