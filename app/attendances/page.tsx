"use client"

import PrivateRoute from "@/components/PrivateRoute"
import AdminLayout from "../AdminLayout"
import { useAuthStore } from "@/Store/authStore"
import { useState } from "react"
import TeacherDailyAbsence from "./TeacherDailyAbsence"

const Attendances = () => {
    const user = useAuthStore((s) => s.user)
    const [activeTab, setActiveTab] = useState({
        tab: {
            label: 'Harian',
            active: true
        },
        tab_2: {
            label: 'Rekap Absen',
            active: false
        },
        tab_3: {
            label: 'Keterangan Wali Kelas',
            active: false
        }
    })

    return (
        <PrivateRoute>
            <AdminLayout>
                {
                    user?.role[0]?.name === "teacher" && <div className="min-h-screen bg-slate-50 p-4">
                        <button
                            className={`py-2 px-4 text-sm font-medium ${activeTab?.tab?.active
                                ? 'border-b-2 border-blue-500 text-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                            onClick={() => setActiveTab({
                                tab: {
                                    label: 'Harian',
                                    active: true
                                },
                                tab_2: {
                                    label: 'Rekap Absen',
                                    active: false
                                },
                                tab_3: {
                                    label: 'Keterangan Wali Kelas',
                                    active: false
                                }
                            })}
                        >
                            {activeTab?.tab?.label}
                        </button>
                        <button
                            className={`py-2 px-4 text-sm font-medium ${activeTab?.tab_2?.active
                                ? 'border-b-2 border-blue-500 text-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                            onClick={() => setActiveTab({
                                tab: {
                                    label: 'Harian',
                                    active: false
                                },
                                tab_2: {
                                    label: 'Rekap Absen',
                                    active: true
                                },
                                tab_3: {
                                    label: 'Keterangan Wali Kelas',
                                    active: false
                                }
                            })}
                        >
                            {activeTab?.tab_2?.label}
                        </button>
                        <button
                            className={`py-2 px-4 text-sm font-medium ${activeTab?.tab_3?.active
                                ? 'border-b-2 border-blue-500 text-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                            onClick={() => setActiveTab({
                                tab: {
                                    label: 'Harian',
                                    active: false
                                },
                                tab_2: {
                                    label: 'Rekap Absen',
                                    active: false
                                },
                                tab_3: {
                                    label: 'Keterangan Wali Kelas',
                                    active: true
                                }
                            })}
                        >
                            {activeTab?.tab_3?.label}
                        </button>
                        <div className={`mt-4 ${activeTab?.tab?.active ? "" : "hidden"}`}>
                            <TeacherDailyAbsence />
                        </div>
                    </div>
                }
            </AdminLayout>
        </PrivateRoute>
    )
}

export default Attendances