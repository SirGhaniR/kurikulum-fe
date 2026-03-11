import { TypeProps } from '@/types'
import { useFetchDailyExam } from './-mutation'

const TeacherView = ({
    user
}: {
    user: TypeProps
}) => {

    const { data } = useFetchDailyExam()

    console.log(data)

    return (
        <div className="mb-6">
            <h4 className="text-2xl md:text-3xl font-semibold text-slate-800">
                Hai, {user?.name}!
            </h4>
            <p className="text-slate-500 text-s mb-6">
                Berikut adalah assesment yang akan dilaksanakan:
            </p>

            {
                data?.data?.length === 0 && <i className="text-slate-500 text-center">Data Ulangan Harian belum dibuat</i>
            }
        </div>
    )
}

export default TeacherView