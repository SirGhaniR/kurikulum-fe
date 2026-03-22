import { dailyExamStore } from '@/Store/dailyExamStore'
import { DailyExamListForStudentProps, TypeProps } from '@/types'
import { useFetchListExamForStudent } from './-mutation'
import ExamLayout from './student/ExamLayout'
import { TokenView } from './student/TokenView'
import { useEffect, useState } from 'react'
import CardExamStudent from '@/components/CardExamStudent'
import { useRouter } from 'next/navigation'
import { Ban } from 'lucide-react'
import BottomNavbar from '@/components/BottomNavbar'
import { fortmatTime } from '@/utils'

const StudentView = ({
    user
}: {
    user: TypeProps
}) => {
    const dailyExamData = dailyExamStore((s) => s?.dailyExamData)
    const resetStore = dailyExamStore.getState();

    const { data, refetch } = useFetchListExamForStudent()

    const [tokenViewShow, setTokenViewShow] = useState(false)
    const { remainingMs, isExpired } = useExamTimer(dailyExamData?.end_time);
    const { hours, minutes, seconds } = fortmatTime(remainingMs);

    const router = useRouter()

    const refreshPage = () => router.refresh()


    useEffect(() => {
        if (remainingMs <= 0 && dailyExamData?.end_time) {
            resetStore.resetDailyExamData();
            refreshPage();
        }
    }, [remainingMs, dailyExamData]);

    if (isExpired) {
        return (
            <div className="text-red-600 font-semibold column flex flex-col">
                <span className="flex justify-center">
                    <Ban size={20} className="mr-3" /> ujian telah berakhir
                </span>
                <button
                    onClick={() => {
                        resetStore.resetDailyExamData();
                        window.location.reload();
                    }}
                    className="bg-blue-500 text-white rounded my-4">Kembali</button>
            </div>
        );
    }

    return (
        <div className='space-y-4'>
            {
                dailyExamData?.end_time &&
                <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded">
                    <span className="text-sm text-gray-600">Sisa waktu:</span>
                    <span className="font-mono font-semibold text-lg">
                        {String(hours).padStart(2, "0")}:
                        {String(minutes).padStart(2, "0")}:
                        {String(seconds).padStart(2, "0")}
                    </span>
                </div>
            }
            {
                dailyExamData?.id === 0 &&
                <div className="p-2 mb-6">
                    <h4 className="text-2xl md:text-3xl font-semibold text-slate-800">
                        Hai, {user?.name}!
                    </h4>
                    <p className="text-slate-500 text-sm">
                        Berikut adalah assesment yang akan dilaksanakan:
                    </p>
                </div>
            }
            {
                dailyExamData?.id !== 0 ?
                    <ExamLayout
                        questions={dailyExamData?.questions?.map((q) => ({
                            id: q.id,
                            order_index: 0,
                            answered: false,
                            question_text: q.question_text,
                            daily_test_id: dailyExamData.id,
                            token: dailyExamData.token,
                            question_type: dailyExamData.exam_type,
                            options: q?.options
                        })) ?? []}
                    /> :
                    tokenViewShow ?
                        <TokenView
                            setTokenViewShow={() => setTokenViewShow(!tokenViewShow)}
                        /> :
                        <div className="flex justify-center flex-wrap">
                            {
                                data?.data?.length == 0 && <i className="text-center text-red-500">Belum ada jadwal assesment</i>
                            }

                            {
                                data?.data?.length > 0 && data?.data?.filter((f: {
                                    status: string;
                                }) => f.status !== 'completed').map((exam: DailyExamListForStudentProps) => <CardExamStudent
                                    data={exam}
                                    key={exam?.id}
                                    setTokenViewShow={() => setTokenViewShow(!tokenViewShow)}
                                />)
                            }
                        </div>
            }

            {
                dailyExamData?.id === 0 && <BottomNavbar refetch={() => refetch()} />
            }
        </div>
    )
}

function useExamTimer(endTime: string) {
    const [remainingMs, setRemainingMs] = useState<number>(0);
    const [isExpired, setIsExpired] = useState(false);

    useEffect(() => {
        const end = new Date(endTime.replace(" ", "T")).getTime();

        const interval = setInterval(() => {
            const now = Date.now();
            const diff = end - now;

            if (diff <= 0) {
                setRemainingMs(0);
                setIsExpired(true);
                clearInterval(interval);
            } else {
                setRemainingMs(diff);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [endTime]);

    return { remainingMs, isExpired };
}


export default StudentView