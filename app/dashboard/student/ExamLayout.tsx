import { Question } from "@/types";
import { useState } from "react";
import { StudentAnswer, useRefreshExamToRoom, useStoreDailyTestQuestionAnswer, useStoreDailyTestQuestionAnswerMultipleChoice } from "../-mutation";
import { Plus } from "lucide-react";
import { QuestionChoice } from "./QuestionChoice";
import BottomSheetJodit from "@/components/BottomSheetJodit";
import QuestionListDrawer from "@/components/QuestionListDrawer";
import ExamBottomNav from "@/components/ExamBottomNav";
import { refresh } from 'next/cache'

export const ExamLayout = ({
    questions
}: {
    questions: Question[],
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [openList, setOpenList] = useState(false);
    const [showAnswerForm, setShowAnswerForm] = useState(false);
    const currentQuestion = questions[currentIndex];

    const handleSubmit = () => {
        setShowAnswerForm(!showAnswerForm)
    }
    const handleSubmitMutipleChice = () => {
        console.log('next step if store answer multiple choice')
    }

    const { data, refetch } = useRefreshExamToRoom(currentQuestion?.daily_test_id, currentQuestion?.id)

    const { mutate } = useStoreDailyTestQuestionAnswer(handleSubmit)
    const { mutate: storeAnswerMultipleChoice } = useStoreDailyTestQuestionAnswerMultipleChoice(handleSubmitMutipleChice)

    const submitAnswearEssay = (value: string) => mutate({
        daily_test_id: currentQuestion?.daily_test_id,
        daily_test_question_id: currentQuestion?.id,
        answer_text: value,
        token: currentQuestion?.token ?? '',
    })

    const submitAnswearMultipleChoice = (value: string) => storeAnswerMultipleChoice({
        daily_test_id: currentQuestion?.daily_test_id,
        daily_test_question_id: currentQuestion?.id,
        selected_option_id: value,
        token: currentQuestion?.token ?? '',
    })

    return (
        <div className="min-h-screen pb-16 bg-slate-50">

            <div className="p-4 md:p-6">
                <h2 className="text-sm text-slate-500 mb-2">
                    Soal {currentIndex + 1} / {questions.length}
                </h2>

                <div
                    className="bg-white rounded shadow p-4"
                    dangerouslySetInnerHTML={{ __html: `${currentQuestion.question_text ?? ""}` }} />

                {
                    currentQuestion?.question_type === 'essay' &&
                    <button
                        onClick={() => setShowAnswerForm(!showAnswerForm)}
                        className="w-full bg-purple-500 flex p-3 text-white my-2">
                        <Plus size={20} /> Jawaban
                    </button>
                }
                {
                    currentQuestion?.question_type === 'essay' &&
                    data?.data?.some((d: StudentAnswer) => d?.daily_test_question_id == currentQuestion?.id) &&
                    <div
                        className="bg-white rounded shadow p-4"
                        dangerouslySetInnerHTML={{
                            __html: `${data?.data?.find((d: StudentAnswer) => d?.daily_test_question_id == currentQuestion?.id)?.answer_text ?? ""}`
                        }} />
                }
                {
                    currentQuestion?.options && currentQuestion.options.length > 0 &&
                    <QuestionChoice
                        value={data?.data?.find((d: {
                            daily_test_question_id: number;
                        }) => d?.daily_test_question_id == currentQuestion?.id)?.selected_option_id}
                        options={currentQuestion?.options || []}
                        onChange={(value: string | number) => submitAnswearMultipleChoice(String(value))}
                    />

                }

            </div>

            <BottomSheetJodit
                open={showAnswerForm}
                onClose={() => setShowAnswerForm(!showAnswerForm)}
                title="Jawaban"
                onSubmit={(value) => submitAnswearEssay(value)}
                value={data?.data?.find((d: StudentAnswer) => d?.daily_test_question_id == currentQuestion?.id)?.answer_text ?? ""}
            />

            <QuestionListDrawer
                open={openList}
                questions={questions}
                currentIndex={currentIndex}
                onSelect={(i) => {
                    setCurrentIndex(i);
                    setOpenList(false);
                }}
                onClose={() => setOpenList(false)}
                data={data?.data}
            />

            {/* Bottom Nav */}
            <ExamBottomNav
                onPrev={() =>
                    setCurrentIndex((i) => Math.max(i - 1, 0))
                }
                onNext={() =>
                    setCurrentIndex((i) =>
                        Math.min(i + 1, questions.length - 1)
                    )
                }
                onRefresh={() => refetch()}
                onOpenList={() => setOpenList(true)}
            />
        </div>)
}

export default ExamLayout;