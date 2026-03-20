import { DailyExamListForStudentProps } from "@/types";
import { Play } from "lucide-react"

const CardExamStudent = ({
    data,
    setTokenViewShow,
}: {
    data: DailyExamListForStudentProps;
    setTokenViewShow: () => void;
}) => {

    return (
        <div
            className={`m-2 max-w-sm
                rounded
                overflow-hidden shadow-lg rounded-lg shadow p-4 text-white
                ${data?.status === 'draft' ?
                    "bg-red-500" :
                    data?.status === 'published' ? "bg-blue-500" :
                        "bg-green-500"}`}
        >
            <div className="text-sm opacity-90">{data?.subject} ({data?.code})</div>
            <div className="text-sm opacity-90">{data?.title}</div>
            <div className="text-3xl font-bold mb-2">{data?.class_room}</div>

            <div className="text-sm opacity-90">Mulai: {data?.started_at}</div>
            <div className="text-sm opacity-90">Akhir: {data?.ended_at}</div>

            {
                data?.status === 'draft' ? <i className="p-2">Ujian belum diaktifkan</i> :
                    data?.status === 'published' ?
                        <button
                            onClick={() => setTokenViewShow()}
                            className={`w-full bg-green-500 py-2 my-3 rounded flex justify-center`}>
                            <Play size={20} />
                            <span className="ml-3">Masuk</span>
                        </button> :
                        <div className="my-3 text-center">
                            <i className="">Ujian selesai</i>
                        </div>
            }
        </div>
    )
}

export default CardExamStudent
