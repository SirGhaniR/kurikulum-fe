"use client"

import { Delete, Edit, Plus } from "lucide-react"
import { useDeleteDailyExam, useFetchDailyExam, useStoreDailyExam, useUpdateDailyExam } from "./-mutation"
import { DailyExamListProps } from "@/types"
import { useState } from "react"
import Modal from "@/components/Modal"
import { useFetchSubjectByTeacher } from "@/Hooks/useFetchSubjectByTeacher"
import { getDistinctClassSubject } from "@/utils"
import Toast from "@/components/Toast"
import ConfirmDeleteModal from "@/components/ConfirmDeleteModal"
import ListQuestionDailyExam from "./ListQuestionDailyExam"

type MutationError = {
    response?: {
        data?: {
            message?: string
        }
    }
};

const ListDailyExam = ({
    className = ''
}) => {

    const { data, refetch } = useFetchDailyExam()
    const { data: dataSubjectByTeacher } = useFetchSubjectByTeacher()

    const distinctData = getDistinctClassSubject(dataSubjectByTeacher?.data ?? []);

    const [formDailyExam, setFormDailyExam] = useState(false)
    const [dailyExamSubmission, setDailyExamSubmission] = useState({
        id: '',
        subject_id: 0,
        title: '',
        class_room_id: 0,
        duration_minutes: 0,
        exam_type: '',
        started_at: '',
        ended_at: '',
    })
    const [dataIdDailyTestWillDeleted, setDataIdDailyTestWillDeleted] = useState<number>(0);
    const [deleteDailyTestConfirm, setDeleteDailyTestConfirm] = useState(false)

    const [showSuccess, setShowSuccess] = useState({
        submitDailyExam: false,
        deleteDailyExam: false,
        updateDailyExam: false,
    });
    const [detailDailyExamShow, setDetailDailyExamShow] = useState(false)
    const [idDailyExam, setIdDailyExam] = useState<number>(0)

    const handleSuccess = () => {
        setShowSuccess({ ...showSuccess, submitDailyExam: true });
        setFormDailyExam(false);
    };
    const handleDeleteSuccess = () => {
        setShowSuccess({ ...showSuccess, deleteDailyExam: true });
        setDeleteDailyTestConfirm(false);
    };
    const handleUpdateSuccess = () => {
        setShowSuccess({ ...showSuccess, updateDailyExam: true });
        setFormDailyExam(false);
    };

    const { mutate, error, isError } = useStoreDailyExam(handleSuccess)
    const { mutate: deleteDailyTest } = useDeleteDailyExam(handleDeleteSuccess)
    const { mutate: updateDailyExam, error: errorUpdate } = useUpdateDailyExam(handleUpdateSuccess)

    return detailDailyExamShow ?
        <ListQuestionDailyExam
            idDailyExam={idDailyExam}
            onBack={() => {
                setDetailDailyExamShow(false)
                refetch()
            }}
        />
        : (
            <div className={`space-y-6 ${className}`}>
                {showSuccess?.submitDailyExam && (
                    <Toast
                        message="ulangan harian berhasil ditambahkan!"
                        onClose={() => {
                            setShowSuccess({ ...showSuccess, submitDailyExam: false })
                        }}
                        duration={4000}
                    />
                )}

                {showSuccess?.updateDailyExam && (
                    <Toast
                        message="ulangan harian berhasil diupdate!"
                        onClose={() => {
                            setShowSuccess({ ...showSuccess, updateDailyExam: false })
                        }}
                        duration={4000}
                    />
                )}

                <div className="flex justify-between">
                    <input
                        type="text"
                        placeholder="Cari materi ujian..."
                        className="w-100 border rounded p-2 mb-4"
                    // value={keyword}
                    // onChange={(e) => setKeyword(e.target.value)}
                    />
                    <button
                        onClick={() => {
                            setDailyExamSubmission({
                                id: '',
                                subject_id: 0,
                                title: '',
                                class_room_id: 0,
                                duration_minutes: 0,
                                exam_type: '',
                                started_at: '',
                                ended_at: '',
                            })
                            setFormDailyExam(true)
                        }}
                        className="bg-green-500 text-white p-2 rounded m-2 flex">
                        <Plus size={20} /> Tambah Ulangan Harian
                    </button>
                </div>

                <table className='w-full'>
                    <thead className='bg-slate-100'>
                        <tr>
                            <th className='p-3 text-left'>No</th>
                            <th className='p-3 text-left'>Durasi (menit)</th>
                            <th className='p-3 text-left'>Status</th>
                            <th className='p-3 text-left'>Kelas</th>
                            <th className='p-3 text-left'>Tipe Ulangan</th>
                            <th className='p-3 text-left'>Mata Pelajaran</th>
                            <th className='p-3 text-left'>Materi</th>
                            <th className='p-3 text-left'>Mulai</th>
                            <th className='p-3 text-left'>Berakhir</th>
                            <th className='p-3 text-left'>Guru</th>
                            <th className='p-3 text-left'>Pertanyaan</th>
                            <th className='p-3 text-left space-x-2'></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data?.data?.length === 0 && (
                                <tr>
                                    <td colSpan={13} className='p-3 text-center'>
                                        Data ulangan harian tidak ditemukan.
                                    </td>
                                </tr>
                            )
                        }
                        {
                            data?.data?.map((item: DailyExamListProps, index: number) => (
                                <tr key={item?.id} className='border-b'>
                                    <td className='p-3'>{index + 1}</td>
                                    <td className='p-3'>{item?.duration_minutes}</td>
                                    <td className='p-3'>{item?.status}</td>
                                    <td className='p-3'>{item?.class_room?.name}</td>
                                    <td className='p-3'>{item?.exam_type}</td>
                                    <td className='p-3'>{item?.subject?.name}</td>
                                    <td className='p-3'>{item?.title}</td>
                                    <td className='p-3'>{item?.started_at}</td>
                                    <td className='p-3'>{item?.ended_at}</td>
                                    <td className='p-3'>{item?.teacher?.name}</td>
                                    <td>
                                        <button
                                            onClick={() => {
                                                setIdDailyExam(item?.id as number)
                                                setDetailDailyExamShow(true)
                                            }}
                                            className="px-2 py-1 bg-blue-500 text-white rounded"
                                        >
                                            <Plus size={20} />
                                        </button>
                                        <br />
                                        {item?.daily_test_questions?.length === 0 ? (
                                            <i className="text-red-500">Belum ada pertanyaan</i>
                                        ) : (
                                            <span className="text-green-500">{item?.daily_test_questions?.length} Pertanyaan</span>
                                        )}
                                    </td>
                                    <td >
                                        <button
                                            onClick={() => {
                                                setDailyExamSubmission({
                                                    id: String(item?.id),
                                                    subject_id: item?.subject_id,
                                                    title: item?.title,
                                                    class_room_id: item?.class_room_id,
                                                    duration_minutes: item?.duration_minutes,
                                                    exam_type: item?.exam_type,
                                                    started_at: item?.started_at,
                                                    ended_at: item?.ended_at,
                                                })

                                                setFormDailyExam(true)
                                            }}
                                            className="px-2 py-1 bg-blue-500 text-white rounded"
                                        >
                                            <Edit size={20} />
                                        </button>
                                        <button
                                            onClick={() => {
                                                setDataIdDailyTestWillDeleted(item?.id as number)
                                                setDeleteDailyTestConfirm(true)
                                            }}
                                            className="px-2 py-1 bg-red-500 text-white rounded"
                                        >
                                            <Delete size={20} />
                                        </button>

                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>

                <ConfirmDeleteModal
                    isOpen={deleteDailyTestConfirm}
                    onCancel={() => setDeleteDailyTestConfirm(false)}
                    onConfirm={() => {
                        deleteDailyTest(dataIdDailyTestWillDeleted)
                    }}
                    loading={false}
                />

                <Modal
                    title={dailyExamSubmission?.id === '' ? "Tambah Ulangan Harian" : "Update Ulangan Harian"}
                    isOpen={formDailyExam}
                    onClose={() => setFormDailyExam(!formDailyExam)}
                    actionForm={() => {
                        if (dailyExamSubmission?.id === '') {
                            mutate(dailyExamSubmission)
                            return
                        }

                        updateDailyExam(dailyExamSubmission)
                    }}

                >
                    {
                        isError &&
                        (error as MutationError)?.response?.data?.message &&
                        <span className="text-red-300">{(error as MutationError)?.response?.data?.message}</span>

                    }
                    {
                        errorUpdate &&
                        (errorUpdate as MutationError)?.response?.data?.message &&
                        <span className="text-red-300">{(errorUpdate as MutationError)?.response?.data?.message}</span>
                    }
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Pilih Mapel / Kelas </label>
                        <select
                            value={dailyExamSubmission?.class_room_id}
                            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                const values = distinctData?.find((newValues: {
                                    code: string;
                                    id: number,
                                    class_id: number,
                                    subject_id: number,
                                    class: string;
                                    subject: string;
                                }) => newValues?.id == parseInt(e?.target?.value));

                                console.log(`VALUES DATA: ${JSON.stringify(values)}`)
                                console.log(`DISTINCT DATA: ${JSON.stringify(distinctData)}`)

                                setDailyExamSubmission({
                                    ...dailyExamSubmission,
                                    subject_id: values?.subject_id,
                                    class_room_id: values?.class_id,
                                })
                            }}
                            className="w-full border rounded px-3 py-2 mb-3"
                        >
                            <option value="">-- PILIH MAPEL / KELAS --</option>
                            {
                                distinctData?.map((classRoom: {
                                    code: string;
                                    id: number,
                                    class_id: number,
                                    subject_id: number,
                                    class: string;
                                    subject: string;
                                }) => <option
                                    value={classRoom.id}
                                    key={classRoom.id}>{classRoom.subject} ({classRoom.code}) / {classRoom?.class}</option>)
                            }
                        </select>
                    </div>
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Materi ulangan</label>
                        <input
                            type="text"
                            value={dailyExamSubmission?.title}
                            onChange={(e) => setDailyExamSubmission({
                                ...dailyExamSubmission,
                                title: e.target.value
                            })}
                            className="w-full border rounded px-3 py-2 mb-3"
                            placeholder="materi ulangan"
                        />
                    </div>
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Durasi (menit)</label>
                        <input
                            type="number"
                            value={dailyExamSubmission?.duration_minutes}
                            onChange={(e) => setDailyExamSubmission({
                                ...dailyExamSubmission,
                                duration_minutes: parseInt(e.target.value)
                            })}
                            className="w-full border rounded px-3 py-2 mb-3"
                            placeholder="materi ulangan"
                        />
                    </div>
                    {
                        dailyExamSubmission?.id === '' &&
                        <div className="m-2">
                            <label className="block text-sm font-medium mb-1">Type Ulangan </label>
                            <select
                                value={dailyExamSubmission?.exam_type}
                                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                    const values = e?.target?.value;

                                    setDailyExamSubmission({
                                        ...dailyExamSubmission,
                                        exam_type: values
                                    })
                                }}
                                className="w-full border rounded px-3 py-2 mb-3"
                            >
                                <option value="">-- Pilih tipe soal --</option>
                                <option value="multiple_choice">-- Pilihan Ganda --</option>
                                <option value="essay">-- Esai --</option>
                                {/* <option value="mixed">-- Pilihan Ganda & Esai--</option> */}
                            </select>
                        </div>
                    }
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Waktu Mulai</label>
                        <input
                            type="datetime-local"
                            value={dailyExamSubmission?.started_at}
                            onChange={(e) => setDailyExamSubmission({
                                ...dailyExamSubmission,
                                started_at: e.target.value
                            })}
                            className="w-full border rounded px-3 py-2 mb-3"
                            placeholder="materi ulangan"
                        />
                    </div>
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Waktu Akhir</label>
                        <input
                            type="datetime-local"
                            value={dailyExamSubmission?.ended_at}
                            onChange={(e) => setDailyExamSubmission({
                                ...dailyExamSubmission,
                                ended_at: e.target.value
                            })}
                            className="w-full border rounded px-3 py-2 mb-3"
                            placeholder="materi ulangan"
                        />
                    </div>
                </Modal>
            </div>
        )
}

export default ListDailyExam