import { DailyExamListProps, PayloadDetail } from "@/types";
import { useFetchDailyExam } from "./-mutation"
import { useState } from "react";
import CorrectionPage from "./CorrectionPage";

const ListDailyExamResult = () => {

    const { data } = useFetchDailyExam()
    const [showStudentCorrection, setShoeStudentCorrection] = useState(false)
    const [detailExam, setDetailExam] = useState<PayloadDetail>({
        title: "",
        started_at: '',
        ended_at: '',
        studentId: 0,
        examId: 0
    })

    return (<div className="space-y-6 p-3">
        {
            showStudentCorrection ?
                <CorrectionPage
                    detailExam={detailExam}
                    back={() => setShoeStudentCorrection(!showStudentCorrection)}
                /> :

                <>
                <div className="flex justify-end gap-2 mb-3">
                    <button
                        onClick={() => {}}
                        className="flex items-center gap-1 px-3 py-2 rounded bg-blue-500 text-white text-sm hover:bg-blue-600"
                    >
                        Import
                    </button>
                    <button
                        onClick={() => {}}
                        className="flex items-center gap-1 px-3 py-2 rounded bg-green-600 text-white text-sm hover:bg-green-700"
                    >
                        Export
                    </button>
                </div>
                <table className="w-full p-4" >
                    <thead className="bg-slate-100">
                        <tr className="border-b text-center">
                            <th> No. </th>
                            <th> Status</th>
                            <th> Kelas</th>
                            <th> Mata Pelajaran</th>
                            <th> Materi</th>
                            <th> Partisipan / Jawaban</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data?.data?.length === 0 &&
                            <tr>
                                <td colSpan={6} className="text-center p-4">
                                    Data ulangan harian tidak ditemukan.
                                </td>
                            </tr>
                        }
                        {
                            data?.data?.map((exam: DailyExamListProps, index: number) => (
                                <tr key={exam.id} className="border-b text-center ">
                                    <td>{index + 1}</td>
                                    <td>{exam?.status}</td>
                                    <td>{exam?.class_room?.name}</td>
                                    <td>{exam?.subject?.name}</td>
                                    <td>{exam?.title}</td>
                                    <td>
                                        {
                                            exam?.participants?.length === 0 &&
                                            <i>Ujian Belum dimulai / siswa belum mengikuti ujian</i>
                                        }
                                        <ul>
                                            {
                                                exam?.participants &&
                                                exam?.participants?.length > 0 &&
                                                exam?.participants?.map((result, idx) => <li key={idx} className="my-3">
                                                    {idx + 1} . {result?.name} <button
                                                        onClick={() => {
                                                            setShoeStudentCorrection(!showStudentCorrection);
                                                            setDetailExam({
                                                                title: exam?.title,
                                                                started_at: exam?.started_at,
                                                                ended_at: exam?.ended_at,
                                                                studentId: result?.id ?? 0,
                                                                examId: exam?.id ?? 0
                                                            });
                                                        }}
                                                        className="p-2 rounded text-white bg-green-500">Koreksi</button>
                                                </li>)
                                            }
                                        </ul>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
                </>
        }
    </div>)

}

export default ListDailyExamResult