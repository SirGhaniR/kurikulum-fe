"use client"

import PrivateRoute from '@/components/PrivateRoute'
import AdminLayout from '../AdminLayout'
import { Loader, Plus } from 'lucide-react'
import { useState, useMemo } from 'react'
import { useClassRoom, useStudent } from './-mutation'
import { StudentTable } from './StudentTable'

const Students = () => {
    const { data } = useClassRoom();
    const { data: dataStudent, isLoading: isLoadingStudent, isError: isErrorStudent, error: error } = useStudent();

    const [activeTab, setActiveTab] = useState<number | null>(null);

    // Compute tab state from data using useMemo to avoid useEffect anti-pattern
    const tab = useMemo(() => {
        if (!data?.data) return [];
        return data.data;
    }, [data])

    // Get the current active tab id - defaults to first tab if none selected
    const getActiveTabId = () => {
        if (activeTab !== null) return activeTab;
        if (data?.data?.length > 0) return data.data[0].id;
        return null;
    };

    const chooseTab = (id: number) => {
        setActiveTab(id);
    }

    console.log(`Active Tab: ${JSON.stringify(activeTab)}`)
    console.log(`Data Student: ${JSON.stringify(dataStudent?.data)}`)

    return (
        <PrivateRoute>
            <AdminLayout>
                <div className="space-y-6">

                    {
                        isLoadingStudent &&
                        <Loader />
                    }

                    {
                        isErrorStudent &&
                        <h1 className="text-danger">{error.message}</h1>
                    }

                    <div className="flex justify-between">
                        <h1 className="font-bold">Data Siswa</h1>
                        <button
                            className={`text-sm font-medium border-2 border text-blue-500 p-2 flex`}
                        // onClick={() => setFormAdd(true)}
                        >
                            <Plus size={20} /> Tambah Data Siswa
                        </button>
                    </div>

                    <div className="bg-white rounded shadow overflow-auto">
                        {tab.map((item: {
                            id?: number,
                            active?: boolean,
                            name?: string
                        }) => (
                            <button
                                key={item.id}
                                className={`flex-shrink-0 w-40 py-2 px-4 text-sm font-medium text-center ${getActiveTabId() === item.id
                                    ? 'border-b-2 border-blue-500 text-blue-600'
                                    : 'text-gray-500 hover:text-gray-700'
                                    }`}
                                onClick={() => {
                                    if (item.id !== undefined) {
                                        chooseTab(item.id);
                                    }
                                }}
                            >
                                Kelas  {item.name}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white rounded shadow overflow-auto">
                        <StudentTable
                            list={dataStudent?.data?.filter((d: {
                                student: {
                                    class_room: {
                                        id: number
                                    }
                                }
                            }) => d?.student?.class_room?.id === activeTab)
                            } onDelete={() => { }} onEdit={() => { }} />
                    </div>
                </div>
            </AdminLayout>
        </PrivateRoute>
    )
}

export default Students