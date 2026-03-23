import { MoveLeft } from "lucide-react";
import { useState } from "react";
import { useCorrectionTheExam, useFetchResultExamDetailByStudent } from "./-mutation";
import Modal from "@/components/Modal";
import { PayloadDetail } from "@/types";


const CorrectionPage = ({
    back,
    detailExam
}: {
    detailExam: PayloadDetail;
    back: () => void
}) => {

    const { data } = useFetchResultExamDetailByStudent(Number(detailExam?.examId), Number(detailExam?.studentId))
    const [showCorrectionForm, setShowCorrectionForm] = useState(false)
    const [questionAnswerDetail, setQuestionAnswerDetail] = useState({
        id: 0,
        number_of_question: 0,
        question_text: '',
        question_type: '',
        score_weight: 0,
        is_correct: false,
        score: 0,
        answer_text: '',
        selected_option_id: null as number | string | null
    })

    const onSuccessSubmission = () => {
        setQuestionAnswerDetail({
            id: 0,
            number_of_question: 0,
            question_text: '',
            question_type: '',
            score_weight: 0,
            is_correct: false,
            score: 0,
            answer_text: '',
            selected_option_id: null
        })
        setShowCorrectionForm(false)
    }

    const { mutate, isError, isSuccess } = useCorrectionTheExam(onSuccessSubmission)

    // Define the type for daily test questions based on the API response structure
    type DailyTestQuestion = {
        id: number;
        question_text: string;
        question_type: string;
        score_weight: number;
        daily_test_question_answear_student?: {
            selected_option_id?: number | string;
        };
        daily_test_question_option?: {
            id?: number;
            is_correct?: string;
        }[];
    };

    function calculateScore(questions: DailyTestQuestion[]): number {
        let totalWeight = 0;
        let earnedScore = 0;

        questions.forEach((q) => {
            const weight = Number(q.score_weight) || 0;
            totalWeight += weight;

            const studentAnswer = q.daily_test_question_answear_student;
            if (!studentAnswer) return;

            const selectedOptionId = Number(studentAnswer.selected_option_id);

            // cari jawaban benar
            const correctOption = q.daily_test_question_option?.find(
                (opt) => Number(opt.is_correct) === 1
            );

            if (!correctOption) return;

            if (selectedOptionId === correctOption.id) {
                earnedScore += weight;
            }
        });

        if (totalWeight === 0) return 0;

        const finalScore = (earnedScore / totalWeight) * 100;

        return Math.round(finalScore); // bulatkan
    }

    return (
        <>
            <div className="flex justify-between items-center mb-4">
                <button
                    onClick={() => back()}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex"
                >
                    <MoveLeft className="mr-3" /> Back
                </button>
            </div>
            <div className="w-full flex justify-between  overflow-hidden">
                <div className="border-r p-4">
                    {/* Left Panel */}
                    <h2 className="text-lg font-semibold text-gray-700 mb-6">
                        {data?.title} ({data?.exam_type})
                    </h2>

                    <div className="mb-6 text-sm text-gray-600">
                        <p>
                            <span className="font-semibold">Mulai Ujian :</span>{" "}
                            {data?.started_at}
                        </p>
                    </div>
                    <div className="mb-6 text-sm text-gray-600">
                        <p>
                            <span className="font-semibold">Akhir Ujian :</span>{" "}
                            {data?.ended_at}
                        </p>
                    </div>
                    <div className="mb-6 text-sm text-gray-600">
                        <p>
                            <span className="font-semibold">Status Ujian :</span>{" "}
                            {data?.status}
                        </p>
                    </div>
                    <div className="mb-6 text-sm text-gray-600">
                        <p>
                            <span className="font-semibold">Durasi :</span>{" "}
                            {data?.duration_minutes} menit
                        </p>
                    </div>
                    <div className="mb-6 text-sm text-gray-600">
                        <p>
                            <span className="font-semibold">Nama Siswa :</span>{" "}
                            {data?.participants?.[0]?.name ?? ""}
                        </p>
                    </div>

                    <div className="flex items-center gap-10 mb-6">
                        <div>
                            <p className="text-gray-500 text-sm">Total soal</p>
                            <p className="text-5xl font-light text-gray-600">{data?.daily_test_questions?.length}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm">Score</p>
                            <p className="text-5xl font-semibold text-emerald-500">
                                {
                                    data?.exam_type === 'essay' && data?.daily_test_questions &&
                                    (
                                        (data?.daily_test_questions?.reduce((a: number, b) => {
                                            const studentScore = b?.daily_test_question_answear_student?.score ?? 0;
                                            return a + (typeof studentScore === 'number' ? studentScore : parseInt(studentScore) || 0);
                                        }, 0) * 100)
                                        / ((data?.daily_test_questions?.length ?? 1) * 10)
                                    )
                                }
                                {
                                    data?.exam_type === 'multiple_choice' &&
                                    data?.daily_test_questions &&
                                    calculateScore(data?.daily_test_questions)
                                }
                            </p>
                        </div>
                    </div>
                </div>
                <div className="p-8 relative w-full">
                    {
                        data?.daily_test_questions?.map((q, i) => <div className="space-y-5 mb-4" key={i}>
                            <div className="flex">
                                {i + 1}.<p className="ml-2 text-gray-800" dangerouslySetInnerHTML={{ __html: q?.question_text }} />
                            </div>
                            <div className="space-y-2">
                                {
                                    q?.question_type === "essay" && <>
                                        <p className="font-bold">Jawaban Siswa : </p>
                                        <p className="font-italic" dangerouslySetInnerHTML={{ __html: q?.daily_test_question_answear_student?.answer_text ?? "<i>Siswa tidak mengisi</i>" }} />
                                        <button
                                            onClick={() => {
                                                setShowCorrectionForm(true)
                                                setQuestionAnswerDetail({
                                                    number_of_question: i + 1,
                                                    question_text: q?.question_text ?? '',
                                                    question_type: q?.question_type ?? '',
                                                    score_weight: q?.score_weight ?? 0,
                                                    is_correct: Boolean(q?.daily_test_question_answear_student?.is_correct) || q?.daily_test_question_answear_student?.is_correct === 1 || q?.daily_test_question_answear_student?.is_correct === '1',
                                                    score: q?.daily_test_question_answear_student?.score ?? 0,
                                                    answer_text: q?.daily_test_question_answear_student?.answer_text ?? '',
                                                    selected_option_id: (() => {
                                                        const val = q?.daily_test_question_answear_student?.selected_option_id;
                                                        if (val !== undefined && val !== null) {
                                                            return typeof val === 'number' ? val : Number(val);
                                                        }
                                                        return null;
                                                    })(),
                                                    id: q?.daily_test_question_answear_student?.id ?? 0,
                                                })
                                            }}
                                            className="bg-green-500 text-white p-2 rounded">Koreksi</button>
                                    </>
                                }
                                {
                                    q?.question_type === "multiple_choice" &&
                                    q?.daily_test_question_option?.map((option) => (
                                        <div
                                            key={option.label}
                                            className={`flex items-start gap-4 p-4 rounded-xl border ${option?.is_correct && option.id == q?.daily_test_question_answear_student?.selected_option_id
                                                ? "border-emerald-500 bg-emerald-50"
                                                : "border-gray-200"
                                                }`}
                                        >
                                            <div
                                                className={`w-8 h-8 flex items-center justify-center rounded-md font-semibold ${option?.is_correct && option.id === q?.daily_test_question_answear_student?.selected_option_id
                                                    ? "bg-emerald-500 text-white"
                                                    : "bg-gray-100 text-gray-600"
                                                    }`}
                                            >
                                                {option?.label}
                                            </div>
                                            <p className="text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: option?.option_label ?? "" }} />
                                        </div>
                                    ))}
                            </div>
                        </div>)
                    }

                </div>
            </div>

            <Modal
                title={"Koreksi Soal"}
                isOpen={showCorrectionForm}
                onClose={() => {
                    setShowCorrectionForm(!showCorrectionForm)
                    setQuestionAnswerDetail({
                        id: 0,
                        number_of_question: 0,
                        question_text: '',
                        question_type: '',
                        score_weight: 0,
                        is_correct: false,
                        score: 0,
                        answer_text: '',
                        selected_option_id: null
                    })
                }}
                actionForm={() => {
                    mutate(questionAnswerDetail)
                }}

            >
                {/* {
                        isError &&
                        (error as any)?.response?.data?.message &&
                        <span className="text-red-300">{(error as any)?.response?.data?.message}</span>
                    } */}
                {/*
                {
                    isUpdateError &&
                    (isUpdateError as any)?.response?.data?.message &&
                    <span className="text-red-300">{(isUpdateError as any)?.response?.data?.message}</span>
                } */}
                <div className="m-2">
                    <label className="block text-sm font-medium mb-1">
                        Type Soal : {questionAnswerDetail?.question_type}
                    </label>
                </div>
                <div className="m-2">
                    <label className="block text-sm font-medium mb-1">
                        Score Maksimal : {questionAnswerDetail?.score_weight}
                    </label>
                </div>
                <div className="m-2">
                    <div className="flex">
                        <label className="block text-sm font-medium mb-1 mr-2">
                            {questionAnswerDetail?.number_of_question}.
                        </label>
                        <label className="block text-sm font-medium mb-1" dangerouslySetInnerHTML={{ __html: questionAnswerDetail?.question_text }} />
                    </div>
                </div>
                <div className="m-2">
                    <div className="flex">
                        <label className="block text-sm font-medium mb-1 mr-2 italic">
                            Jawaban Siswa:
                        </label>
                        <label className="block text-sm font-medium mb-1" dangerouslySetInnerHTML={{ __html: questionAnswerDetail?.question_text }} />
                    </div>
                </div>
                <div className="m-2">
                    <label className="block text-sm font-medium mb-1">Score</label>
                    <input
                        type="number"
                        min={0}
                        max={questionAnswerDetail?.score_weight}
                        value={questionAnswerDetail?.score}
                        onChange={(e) => {
                            if (parseInt(e.target.value) > questionAnswerDetail?.score_weight || Number.isNaN(e.target.value)) {
                                alert(`nilai maksimum yang diatur: ${questionAnswerDetail?.score_weight}`)
                                setQuestionAnswerDetail({
                                    ...questionAnswerDetail,
                                    score: 0
                                })
                                return
                            }
                            setQuestionAnswerDetail({
                                ...questionAnswerDetail,
                                score: parseInt(e.target.value)
                            })
                        }
                        }
                        className="w-full border rounded px-3 py-2 mb-3"
                        placeholder="Score Jawaban"
                    />
                </div>
            </Modal>
        </>
    )
}

export default CorrectionPage
