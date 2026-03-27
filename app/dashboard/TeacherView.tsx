import { DailyExamListProps, TypeProps } from '@/types'
import { useEndExam, useFetchDailyDetailExam, useFetchDailyExam, usePlayExam } from './-mutation'
import CardExam from '@/components/CardExam'
import { useState } from 'react'
import { ListParticipant } from './ListParticipant'
import Toast from '@/components/Toast'
import AcademicCalendar from '@/components/AcademicCalendar'

const TeacherView = ({
    user
}: {
    user: TypeProps
}) => {

    const { data } = useFetchDailyExam()
    const [selectedId, setSelectedId] = useState<number | null>(null)
    const [showParticipanList, setShowParticipantList] = useState(false)
    const [notificationShow, setNotificactionShow] = useState({
        show: false,
        message: ''
    })

    const notifCallBack = () => {

        setNotificactionShow({
            show: true,
            message: "Soal sudah diaktifkan / non-aktifkan!"
        })

    }

    const { mutate, isError, error } = usePlayExam(notifCallBack)
    const { data: detailExam, refetch: refetchDetail } = useFetchDailyDetailExam(selectedId)
    const { mutate: endExam, isError: isErrorEndExam, error: errorEndExam } = useEndExam(notifCallBack)

    const submitPlay = (value: number) => mutate(value)

    const finishExam = (id: number) => endExam(id)

    return (
        <div className="mb-6">
            <h4 className="text-2xl md:text-3xl font-semibold text-slate-800">
                Hai, {user?.name}!
            </h4>
            <p className="text-slate-500 text-s mb-6">
                Berikut adalah assesment yang akan dilaksanakan:
            </p>

            {notificationShow?.show && (
                <Toast
                    message={notificationShow.message}
                    onClose={() => {
                        setNotificactionShow({ show: false, message: '' })
                    }}
                    duration={4000}
                />
            )}

            {
                showParticipanList ?
                    detailExam && <ListParticipant
                        switchView={() => setShowParticipantList(!showParticipanList)}
                        detailExam={detailExam}
                        refresh={() => refetchDetail()}
                    /> :
                    <div className="grid grid-cols-4 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
                        {
                            data?.data?.length === 0 && <i className="text-slate-500 text-center">Data Ulangan Harian belum dibuat</i>
                        }
                        {
                            data?.data?.map((exam: DailyExamListProps) => <CardExam
                                key={exam?.id}
                                data={exam}
                                payload={() => {
                                    const examId = exam?.id;
                                    if (examId !== undefined) {
                                        const numericId = typeof examId === 'string' ? parseInt(examId, 10) : examId;
                                        submitPlay(numericId);
                                    }
                                }}
                                switchView={() => {
                                    const examId = exam?.id;
                                    if (examId !== undefined) {
                                        const numericId = typeof examId === 'string' ? parseInt(examId, 10) : examId;
                                        setSelectedId(numericId);
                                        setShowParticipantList(!showParticipanList);
                                    }
                                }}
                                finishExam={() => {
                                    const examId = exam?.id;
                                    if (examId !== undefined) {
                                        const numericId = typeof examId === 'string' ? parseInt(examId, 10) : examId;
                                        finishExam(numericId);
                                    }
                                }}
                            />)
                        }
                    </div>
            }

            <AcademicCalendar user={user} />

        </div>
    )
}

export default TeacherView