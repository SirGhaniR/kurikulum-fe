import AcademicCalendar from "@/components/AcademicCalendar"
import { TypeProps } from "@/types"


const CurriculumView = ({
    user
}: {
    user: TypeProps
}) => {

    return (
        <div className="mb-6">
            <h4 className="text-2xl md:text-3xl font-semibold text-slate-800">
                Hai, {user?.name}!
            </h4>

            <AcademicCalendar user={user} />
        </div>
    )
}

export default CurriculumView