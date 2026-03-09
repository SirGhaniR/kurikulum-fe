import { create } from "zustand";
import { DailyExamDataType, ExamState } from "@/types";
import { persist } from "zustand/middleware";

export const dailyExamStore = create<ExamState>()(
    persist(
        (set) => ({
            dailyExamData: {
                id: 0,
                title: "",
                exam_type: "",
                duration_minutes: 0,
                end_time: "",
                questions: [],
                token: '',
            },

            setDailyExamData: (dailyExamData: DailyExamDataType) => {
                set({ dailyExamData });
            },

            resetDailyExamData: () => set({
                dailyExamData: {
                    id: 0,
                    title: "",
                    exam_type: "",
                    duration_minutes: 0,
                    end_time: "",
                    questions: [],
                    token: '',
                },
            })
        }),
        {
            name: "daily-exam-data",
        }
    )
);
