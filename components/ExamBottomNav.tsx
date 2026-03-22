import { ChevronLeft, ChevronRight, List, RefreshCw } from "lucide-react";

interface Props {
    onPrev: () => void;
    onNext: () => void;
    onRefresh: () => void;
    onOpenList: () => void;
}

export default function ExamBottomNav({
    onPrev,
    onNext,
    onRefresh,
    onOpenList,
}: Props) {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t shadow-md">
            <div className="flex justify-around items-center h-14">
                <button
                    onClick={onPrev}
                    className="flex flex-col items-center text-xs text-slate-600"
                >
                    <ChevronLeft size={20} />
                    Prev
                </button>

                <button
                    onClick={onOpenList}
                    className="flex flex-col items-center text-xs text-slate-600"
                >
                    <List size={20} />
                    Soal
                </button>

                <button
                    onClick={() => onRefresh()}
                    className="flex flex-col items-center text-xs text-slate-600"
                >
                    <RefreshCw size={20} />
                    Refresh
                </button>

                <button
                    onClick={onNext}
                    className="flex flex-col items-center text-xs text-slate-600"
                >
                    <ChevronRight size={20} />
                    Next
                </button>
            </div>
        </div>
    );
}
