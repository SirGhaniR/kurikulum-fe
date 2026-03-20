import ProgressBar from "@/components/ProgressBar";
import { DailyDetailExamProps } from "@/types";
import { MoveLeft, ShieldClose } from "lucide-react";
import { useEffect } from "react";

export const ListParticipant = ({
    switchView,
    detailExam,
    refresh
}: {
    switchView: () => void;
    detailExam: DailyDetailExamProps;
    refresh: () => void
}) => {

    useEffect(() => {
        if (!detailExam?.data?.id) return;

        console.log("Monitoring dimulai: Refresh setiap 30 detik");

        const intervalId = setInterval(() => {
            refresh();
        }, 30000);

        return () => {
            clearInterval(intervalId);
            console.log('Monitoring dihentikan.');
        };
    }, [detailExam?.data?.id, refresh]); // Dependency yang benar

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-4">
                <button
                    onClick={() => switchView()}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    <MoveLeft />
                </button>
                <h2 className="font-bold text-3xl">Monitoring Participants</h2>
                <span></span>
            </div>

            <div className="mt-4 max-h-[800px] overflow-y-auto rounded">
                <table className="w-full" >
                    <thead className="bg-slate-100">
                        <tr className="border-b text-left">
                            <th> Durasi (menit)</th>
                            <td colSpan={3}>: {detailExam?.data?.duration_minutes}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th> Kelas</th>
                            <td colSpan={4}>: {detailExam?.data?.class_room?.name}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th> Status</th>
                            <td colSpan={4}>: {detailExam?.data?.status}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th> Tipe Ulangan</th>
                            <td colSpan={4}>: {detailExam?.data?.exam_type}</td>
                        </tr>

                        <tr className="border-b text-left">
                            <th> Mata Pelajaran</th>
                            <td colSpan={4}>: {detailExam?.data?.subject?.name}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th> Materi</th>
                            <td colSpan={4}>: {detailExam?.data?.title}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th>Mulai</th>
                            <td colSpan={4}>: {detailExam?.data?.started_at}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th>Berakhir</th>
                            <td colSpan={4}>: {detailExam?.data?.ended_at}</td>
                        </tr>
                        <tr className="border-b text-left">
                            <th>Guru</th>
                            <td colSpan={4}>: {detailExam?.data?.teacher?.name}</td>
                        </tr>
                    </thead>
                    <thead className='top-[220px] bg-slate-100 z-30 shadow'>
                        <tr className='border-b'>
                            <th className='text-left'>No</th>
                            <th className='text-left'>Peserta</th>
                            <th className='text-left'>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            detailExam?.data?.participants?.map((p:
                                {
                                    id: number;
                                    name?: string;
                                    participan_answers?: {
                                        id?: number;
                                        daily_test_id?: number;
                                        daily_test_question_id?: number;
                                        participan_answers?: {
                                            id?: number;
                                            answer_text?: string;
                                            is_correct?: string;
                                            score?: number;
                                        }[]
                                    }[]
                                }
                                , index: number) => <tr className="border" key={p?.id}>
                                    <td>{index + 1}.</td>
                                    <td>{p?.name}</td>
                                    <td>
                                        <ProgressBar
                                            value={p?.participan_answers?.length ?? 0}
                                            max={detailExam?.data?.daily_test_questions?.length ?? 0}
                                        />
                                    </td>
                                    <td>
                                        <button className="bg-red-500 text-white rounded m-2 p-2 flex">
                                            <ShieldClose /> Kick
                                        </button>
                                    </td>
                                </tr>)
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}