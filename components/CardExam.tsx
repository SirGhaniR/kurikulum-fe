import { DailyExamListProps } from "@/types";
import { Check, Eye, Play, StopCircle } from "lucide-react"
import Link from "next/link";

const CardExam = ({
    data,
    payload,
    switchView,
    finishExam
}: {
    data: DailyExamListProps;
    payload: (e: unknown) => void;
    switchView: () => void;
    finishExam: () => void;
}) => {

    return (
        <>
            <div
                className={`rounded-lg shadow p-4 text-white ${data?.status === 'draft' ?
                    "bg-blue-500" :
                    data?.status === 'published' ?
                        "bg-green-500" :
                        "bg-red-500"
                    } flex flex-col`}
            >
                <div className="text-sm opacity-90">{data?.subject?.name} ({data?.subject?.code})</div>
                <div className="text-sm opacity-90">{data?.title}</div>
                <div className="text-3xl font-bold mb-2">{data?.class_room?.name}</div>

                <div className="text-sm opacity-90">Mulai: {data?.started_at}</div>
                <div className="text-sm opacity-90">Akhir: {data?.ended_at}</div>
                {
                    data?.status === 'draft' ?
                        <button
                            onClick={() => payload(data?.id)}
                            className="w-full bg-green-500 py-2 my-3 rounded flex justify-center">
                            <Play
                                size={20} /> <span className="ml-3">Mulai</span>
                        </button> :
                        data?.status === 'published' ? <>
                            <div className="bg-blue-500 rounded">
                                <h2 className="text-3xl font-bold text-center">{data?.token}</h2>
                            </div>
                            <div className="flex flex-col justify-center mt-2">
                                <button
                                    onClick={() => switchView()}
                                    className="flex justify-center border">
                                    <Eye size={20} /> <span className="ml-2">Lihat Partisipan</span>
                                </button>
                                <button
                                    onClick={() => finishExam()}
                                    className="flex justify-center bg-red-500 rounded my-2">
                                    <StopCircle size={20} /> <span className="ml-2">Selesaikan Ujian</span>
                                </button>
                            </div>
                        </>
                            : <>
                                <div className="flex justify-center mt-2 border-2 p-1">
                                    <Check

                                        size={20} /> <span className="ml-3">Ujian Selesai</span>
                                </div>
                                <Link
                                    className="flex p-2 justify-center"
                                    href={'/teacher/daily-assesment'}>
                                    <Eye size={20} /> <span className="ml-2">Lihat Hasil</span>
                                </Link>
                            </>
                }
            </div >
        </>
    )
}

export default CardExam
