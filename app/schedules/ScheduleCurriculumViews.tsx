import { useState } from "react"
import { tabItem } from "./-tab"
import { SubjectSchedule } from "./(ScheduleCurriculum)/SubjectSchedule"
import { ListTeacher } from "./(ScheduleCurriculum)/ListTeacher"
import { ListSubject } from "./(ScheduleCurriculum)/ListSubject"


export const ScheduleCurriculumViews = () => {
    const [activeTab, setActiveTab] = useState(tabItem[0]?.id)

    return (
        <>
            <div className="flex border-b border-gray-200">
                {
                    tabItem?.map((item) => (<button key={item?.id} className={`py-2 px-4 text-sm font-medium ${activeTab === item?.id
                        ? 'border-b-2 border-blue-500 text-blue-500'
                        : 'text-gray-500 hover:text-gray-700'
                        }`} onClick={() => setActiveTab(item?.id)}>{item?.label}
                    </button>))
                }
            </div>

            <div className="bg-white rounded shadow overflow-auto mt-4">
                {activeTab === 1 && <SubjectSchedule/>}
                {activeTab === 2 && <ListTeacher/>}
                {activeTab === 3 && <ListSubject/>}
            </div>
        </>
    )
}
