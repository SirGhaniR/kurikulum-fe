import { X } from "lucide-react";

interface Question {
    id: number;
    order_index: number;
    answered: boolean;
}

interface Props {
    open: boolean;
    questions: Question[];
    currentIndex: number;
    onSelect: (index: number) => void;
    onClose: () => void;
    data: any
}

export default function QuestionListDrawer({
    open,
    questions,
    currentIndex,
    onSelect,
    onClose,
    data
}: Props) {

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/40"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="relative w-64 bg-white h-full shadow-lg p-4">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="font-semibold text-slate-700">
                        Daftar Soal
                    </h2>
                    <button onClick={onClose}>
                        <X size={18} />
                    </button>
                </div>

                <div className="grid grid-cols-5 gap-2">
                    {questions.map((q, index) => {
                        const filteredData = data?.find((d: {
                            daily_test_question_id: number
                        }) => d?.daily_test_question_id === q?.id)

                        return <button
                            key={q.id}
                            onClick={() => onSelect(index)}
                            className={`
                                h-10 rounded text-sm font-medium
                                ${filteredData ?
                                    "bg-green-500 text-white" :
                                    index === currentIndex
                                        ? "bg-sky-600 text-white"
                                        : "bg-slate-200 text-slate-700"}
                            `}
                        >
                            {index + 1}
                        </button>
                    })}
                </div>
            </div>
        </div>
    );
}
