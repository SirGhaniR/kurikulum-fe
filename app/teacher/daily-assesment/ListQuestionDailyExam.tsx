import { Check, Delete, Edit, MoveLeft, Plus } from 'lucide-react';
import { useMemo, useRef, useState } from 'react'
import { useDeleteQuestionDailyExam, useFetchDailyDetailExam, useStoreQuestionDailyExam, useStoreQuestionMultipleChoiceDailyExam, useUpdateQuestionDailyExam, useUpdateQuestionMultipleDailyExam } from './-mutation';
import JoditEditor from 'jodit-react';
import Modal from '@/components/Modal';
import ConfirmDeleteModal from '@/components/ConfirmDeleteModal';

type MutationError = {
    response?: {
        data?: {
            message?: string
        }
    }
};

const ListQuestionDailyExam = ({
    idDailyExam,
    onBack
}: {
    idDailyExam: number,
    onBack: () => void;
}) => {
    const { data: detailDailyExam, isLoading: loadingDetailDailyExam } = useFetchDailyDetailExam(idDailyExam)

    const [detailQuestion, setDetailQuestion] = useState({
        id: 0,
        question_text: '',
        score_weight: 0,
    })
    const [formQuestionShow, setFormQuestionShow] = useState(false)
    const [detailQuestionMultipleChoice, setDetailQuestionMultipleChoice] = useState({
        id: 0,
        question_text: '',
        daily_test_id: detailDailyExam?.data?.id,
        question_type: detailDailyExam?.data?.exam_type,
        options: [
            {
                id: 0,
                option_label: 'A',
                option_text: '',
                is_correct: "0"
            },
            {
                id: 0,
                option_label: 'B',
                option_text: '',
                is_correct: "0"
            },
            {
                id: 0,
                option_label: 'C',
                option_text: '',
                is_correct: "0"
            },
            {
                id: 0,
                option_label: 'D',
                option_text: '',
                is_correct: "0"
            },
            {
                id: 0,
                option_label: 'E',
                option_text: '',
                is_correct: "0"
            },

        ]
    });
    const [deleteQuestionConfirm, setDeleteQuestionConfirm] = useState(false);
    const [dataIdQuestionWillDeleted, setDataIdQuestionWillDeleted] = useState(0);

    const submitionSuccees = () => {
        setFormQuestionShow(false);
        setDetailQuestion({
            id: 0,
            question_text: '',
            score_weight: 0,
        });
    }

    const { mutate: storeQuestionDailyExam, error } = useStoreQuestionDailyExam(submitionSuccees)
    const { mutate: storeQuestionMultipleChoiceDailyExam, error: errorMultipleChoice } = useStoreQuestionMultipleChoiceDailyExam(submitionSuccees)
    const { mutate: updateQuestionMultipleChoiceDailyExam } = useUpdateQuestionMultipleDailyExam(submitionSuccees);
    const { mutate: updateDailyExam, error: isUpdateError } = useUpdateQuestionDailyExam(submitionSuccees);
    const { mutate: deleteQuestionDailyExam } = useDeleteQuestionDailyExam(() => {
        setDeleteQuestionConfirm(false);
        setDataIdQuestionWillDeleted(0);
    })


    const config = useMemo(
        () => ({
            readonly: false,
            placeholder: 'Start typing...',
            buttons: ['bold', 'italic', 'underline', '|', 'ul', 'ol', '|', 'font', 'fontsize', 'brush', '|', 'image', 'link', '|', 'align', 'undo', 'redo'
            ],
            height: 400,
            uploader: {
                insertImageAsBase64URI: true
            }
        }),
        []
    );
    const editor = useRef(null);
    const editorQuestion = useRef(null);
    const editorOptionA = useRef(null);
    const editorOptionB = useRef(null);
    const editorOptionC = useRef(null);
    const editorOptionD = useRef(null);
    const editorOptionE = useRef(null);

    const submitDailyExam = () => {
        const payload = detailDailyExam?.data?.exam_type === 'multiple_choice' ? {
            ...detailQuestionMultipleChoice,
            daily_test_id: detailDailyExam?.data?.id,
            question_type: detailDailyExam?.data?.exam_type,
        } : {
            ...detailQuestion,
            daily_test_id: detailDailyExam?.data?.id,
            question_type: detailDailyExam?.data?.exam_type,
        };

        if (detailDailyExam?.data?.exam_type === 'multiple_choice') {
            storeQuestionMultipleChoiceDailyExam(payload);
        } else {
            storeQuestionDailyExam(payload);
        }
    };

    if (loadingDetailDailyExam) {
        return (
            <div className="p-4">
                <p>Loading...</p>
            </div>
        )
    }

    return (
        <div className='p-4'>
            <div className="flex justify-between items-center mb-4">
                <button
                    onClick={() => onBack()}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    <MoveLeft />
                </button>
                <button
                    onClick={() => {
                        setFormQuestionShow(true)

                        if (detailDailyExam?.data?.exam_type === "multiple_choice") {
                            setDetailQuestionMultipleChoice({
                                ...detailQuestionMultipleChoice,
                                id: 0,
                                question_text: '',
                                options: detailQuestionMultipleChoice.options.map((option) => ({
                                    ...option,
                                    id: 0,
                                    option_text: '',
                                    is_correct: "0"
                                }))
                            });
                            return
                        }

                        setDetailQuestion({
                            ...detailQuestion,
                            id: 0,
                            question_text: '',
                            score_weight: 0,
                        });
                    }}
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    <Plus />
                </button>
            </div>
            <div className="mt-4 max-h-[800px] overflow-y-auto rounded">
                <table className="w-full" >
                    <thead className="bg-slate-100">
                        <tr className="border-b text-left">
                            <th> Durasi (menit)</th>
                            <td colSpan={detailDailyExam?.data?.exam_type === "multiple_choice" ? 4 : 3}>: {detailDailyExam?.data?.duration_minutes}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th> Status</th>
                            <td colSpan={detailDailyExam?.data?.exam_type === "multiple_choice" ? 4 : 3}>: {detailDailyExam?.data?.status}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th> Tipe Ulangan</th>
                            <td colSpan={detailDailyExam?.data?.exam_type === "multiple_choice" ? 4 : 3}>: {detailDailyExam?.data?.exam_type}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th> Mata Pelajaran</th>
                            <td colSpan={detailDailyExam?.data?.exam_type === "multiple_choice" ? 4 : 3}>: {detailDailyExam?.data?.subject?.name}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th> Materi</th>
                            <td colSpan={detailDailyExam?.data?.exam_type === "multiple_choice" ? 4 : 3}>: {detailDailyExam?.data?.title}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th>Mulai</th>
                            <td colSpan={detailDailyExam?.data?.exam_type === "multiple_choice" ? 4 : 3}>: {detailDailyExam?.data?.started_at}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th>Berakhir</th>
                            <td colSpan={detailDailyExam?.data?.exam_type === "multiple_choice" ? 4 : 3}>: {detailDailyExam?.data?.ended_at}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th>Guru</th>
                            <td colSpan={detailDailyExam?.data?.exam_type === "multiple_choice" ? 4 : 3}>: {detailDailyExam?.data?.teacher?.name}</td>
                        </tr>
                    </thead>
                    <thead className='top-[220px] bg-slate-100 z-30 shadow'>
                        <tr className='border-b'>
                            <th className='text-left'>No</th>
                            <th className='text-left'>Pertanyaan</th>
                            <th className='text-left'>Bobot Nilai</th>
                            {
                                detailDailyExam?.data?.exam_type === "multiple_choice" && <th className='text-left'>OPSI</th>
                            }
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {detailDailyExam?.data?.daily_test_questions && detailDailyExam?.data?.daily_test_questions.length > 0 ? (
                            detailDailyExam?.data?.daily_test_questions.map((question, index) => (
                                <tr key={question.id} className="border-b">
                                    <td className="p-2 w-50">{index + 1}</td>
                                    <td className="p-2 w-100" dangerouslySetInnerHTML={{ __html: question.question_text }}></td>
                                    <td className="p-2">{question.score_weight}</td>
                                    {
                                        question?.question_type === "multiple_choice" &&
                                        (!question?.daily_test_question_option || question?.daily_test_question_option?.length === 0) &&
                                        <td>
                                            <i>Opsi ada yang belum terisi</i>
                                        </td>
                                    }
                                    {
                                        question?.question_type === "multiple_choice" &&
                                        question?.daily_test_question_option && question?.daily_test_question_option?.length > 0 &&
                                        <td>
                                            {
                                                question?.daily_test_question_option?.map((option) => (
                                                    <div className='flex' key={option?.id}>
                                                        {option.label}.
                                                        <div dangerouslySetInnerHTML={{ __html: option?.option_label ?? "" }} />
                                                        {
                                                            option?.is_correct === "1" ? <Check
                                                                size={20}
                                                                color='white'
                                                                className='bg-green-500 rounded' /> : ""
                                                        }
                                                    </div>
                                                ))
                                            }
                                        </td>
                                    }
                                    <td className="p-2">
                                        <button
                                            onClick={() => {
                                                setFormQuestionShow(true);
                                                if (question?.question_type === "multiple_choice") {
                                                    setDetailQuestionMultipleChoice({
                                                        ...detailQuestionMultipleChoice,
                                                        id: question?.id,
                                                        question_text: question.question_text,
                                                        options: question?.daily_test_question_option?.map((option) => ({
                                                            id: option?.id ?? 0,
                                                            option_label: option?.label ?? '',
                                                            option_text: option?.option_label ?? '',
                                                            is_correct: option?.is_correct ? String(option?.is_correct) : "0"
                                                        })) || []
                                                    })
                                                    return
                                                }
                                                setDetailQuestion({
                                                    ...detailQuestion,
                                                    id: question?.id,
                                                    question_text: question?.question_text,
                                                    score_weight: question?.score_weight,
                                                });
                                            }}
                                            className="px-2 py-1 bg-blue-500 text-white rounded"
                                        >
                                            <Edit size={20} />
                                        </button>
                                        <button
                                            onClick={() => {
                                                setDataIdQuestionWillDeleted(question?.id ?? 0);
                                                setDeleteQuestionConfirm(true);
                                            }}
                                            className="px-2 py-1 bg-red-500 text-white rounded"
                                        >
                                            <Delete size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={2} className="p-2 text-center">Soal ulangan harian belum ditambahkan.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div >

            <ConfirmDeleteModal
                isOpen={deleteQuestionConfirm}
                onCancel={() => setDeleteQuestionConfirm(false)}
                onConfirm={() => {
                    deleteQuestionDailyExam(dataIdQuestionWillDeleted.toString());
                }}
                loading={false}
            />

            {
                detailDailyExam?.data?.exam_type === 'essay' &&
                <Modal
                    title={detailQuestion?.id === 0 ? "Tambah Soal Ulangan Harian" : "Update Soal Ulangan Harian"}
                    isOpen={formQuestionShow}
                    onClose={() => setFormQuestionShow(!formQuestionShow)}
                    actionForm={() => {
                        if (detailQuestion?.id === 0) {
                            submitDailyExam();
                            return
                        }
                        updateDailyExam({
                            ...detailQuestion,
                            daily_test_id: detailDailyExam?.data?.id,
                            question_type: detailDailyExam?.data?.exam_type,
                        })
                    }}

                >
                    {
                        error &&
                        (error as MutationError)?.response?.data?.message &&
                        <span className="text-red-300">{(error as MutationError)?.response?.data?.message}</span>
                    }

                    {
                        isUpdateError &&
                        (isUpdateError as MutationError)?.response?.data?.message &&
                        <span className="text-red-300">{(isUpdateError as MutationError)?.response?.data?.message}</span>
                    }
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Soal Ulangan</label>
                        <JoditEditor
                            config={config}
                            ref={editor}
                            className="editor-content"
                            value={detailQuestion?.question_text}
                            onChange={(newContent: string) => setDetailQuestion({
                                ...detailQuestion,
                                question_text: newContent
                            })}
                        />
                    </div>
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Score</label>
                        <input
                            type="number"
                            value={detailQuestion?.score_weight}
                            onChange={(e) => setDetailQuestion({
                                ...detailQuestion,
                                score_weight: parseInt(e.target.value)
                            })}
                            className="w-full border rounded px-3 py-2 mb-3"
                            placeholder="Bobot Nilai"
                        />
                    </div>
                </Modal>
            }

            {
                detailDailyExam?.data?.exam_type === 'multiple_choice' &&
                <Modal
                    title={detailQuestion?.id === 0 ? "Tambah Soal Ulangan Harian" : "Update Soal Ulangan Harian"}
                    isOpen={formQuestionShow}
                    onClose={() => setFormQuestionShow(!formQuestionShow)}
                    actionForm={() => {
                        if (detailQuestionMultipleChoice?.id === 0) {
                            submitDailyExam();
                            return
                        }
                        updateQuestionMultipleChoiceDailyExam(detailQuestionMultipleChoice)
                    }}

                >
                    {
                        errorMultipleChoice &&
                        (errorMultipleChoice as MutationError)?.response?.data?.message &&
                        <span className="text-red-300">{(errorMultipleChoice as MutationError)?.response?.data?.message}</span>
                    }

                    {
                        isUpdateError &&
                        (isUpdateError as MutationError)?.response?.data?.message &&
                        <span className="text-red-300">{(isUpdateError as MutationError)?.response?.data?.message}</span>
                    }
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Soal Ulangan</label>
                        <JoditEditor
                            config={config}
                            ref={editorQuestion}
                            className="editor-content"
                            value={detailQuestionMultipleChoice?.question_text}
                            onChange={(newContent: string) => setDetailQuestionMultipleChoice({
                                ...detailQuestionMultipleChoice,
                                question_text: newContent
                            })}
                        />
                    </div>
                    {
                        detailQuestionMultipleChoice?.options?.map((option, index: number) => (
                            <div className="m-2" key={index}>
                                <label className="block text-sm font-medium mb-1">
                                    Opsi {option.option_label}
                                    <input
                                        type="checkbox"
                                        checked={option.is_correct === "1"}
                                        onChange={(e) => {
                                            const updatedOptions = [...detailQuestionMultipleChoice.options];
                                            console.log(updatedOptions)
                                            updatedOptions[index].is_correct = e.target.checked ? "1" : "0";
                                            setDetailQuestionMultipleChoice({
                                                ...detailQuestionMultipleChoice,
                                                options: updatedOptions
                                            });
                                        }}
                                        className="m-2 form-checkbox"
                                    />
                                    <span>Benar</span>

                                </label>
                                <JoditEditor
                                    config={config}
                                    ref={index === 0 ? editorOptionA :
                                        index === 1 ? editorOptionB :
                                            index === 2 ? editorOptionC :
                                                index === 3 ? editorOptionD :
                                                    editorOptionE
                                    }
                                    className="editor-content"
                                    value={option.option_text}
                                    onChange={(newContent: string) => {
                                        const updatedOptions = [...detailQuestionMultipleChoice.options];
                                        updatedOptions[index].option_text = newContent
                                        setDetailQuestionMultipleChoice({
                                            ...detailQuestionMultipleChoice,
                                            options: updatedOptions
                                        });
                                    }}

                                />
                                <label className="inline-flex items-center">

                                </label>
                            </div>
                        ))
                    }
                </Modal>
            }
        </div>
    )
}

export default ListQuestionDailyExam