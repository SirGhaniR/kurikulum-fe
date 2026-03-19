'use client'

import AdminLayout from '@/app/AdminLayout'
import PrivateRoute from '@/components/PrivateRoute'
import { tabItem } from './-tab'
import { useState } from 'react'
import ListDailyExam from './ListDailyExam'
import UploadImageQuestion from './UploadImageQuestion'

const DailyAssesment = () => {

    const [activeTab, setActiveTab] = useState(tabItem[0]?.id)

    return (
        <PrivateRoute>
            <AdminLayout>
                <div className="flex border-b border-gray-200">
                    {
                        tabItem?.map((item) => (<button key={item?.id} className={`py-2 px-4 text-sm font-medium ${activeTab === item?.id
                            ? 'border-b-2 border-blue-500 text-blue-500'
                            : 'text-gray-500 hover:text-gray-700'
                            }`} onClick={() => setActiveTab(item?.id)}>{item?.label}
                        </button>))
                    }
                </div>

                {
                    activeTab === 1 &&
                    <div className="bg-white rounded shadow overflow-auto mt-4">
                        <ListDailyExam className="p-4" />
                    </div>
                }
                {
                    activeTab === 2 &&
                    <div className="bg-white rounded shadow overflow-auto mt-4">
                        <UploadImageQuestion />
                    </div>
                }
            </AdminLayout>
        </PrivateRoute>
    )
}

export default DailyAssesment