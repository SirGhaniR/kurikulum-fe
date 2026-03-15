'use client'

import PrivateRoute from '@/components/PrivateRoute'
import AdminLayout from '../AdminLayout'
import { useFetchModules, useStoreModules } from './-mutation'
import { Plus } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { ModuleSubmissionProps } from '@/types'
import Modal from '@/components/Modal'
import { useFetchSubjectByTeacher } from '@/Hooks/useFetchSubjectByTeacher'
import { getDistinctClassSubject } from '@/utils'
import JoditEditor from 'jodit-react'
import Toast from '@/components/Toast'
import Accordion from '@/components/Accordion'

const CpAtp = () => {
    type MutationError = {
        response?: {
            data?: {
                message?: string
            }
        }
    };

    const { data } = useFetchModules()

    const { data: subject } = useFetchSubjectByTeacher()
    const distinctData = getDistinctClassSubject(subject?.data ?? []);

    const [moduleSubmission, setModuleSubmission] = useState<ModuleSubmissionProps>({
        id: 0,
        phase: '',
        subject_id: 0,
        title: '',
        class: '',
        subject: '',
        meeting_range: 0,
        total_hours: 0,
        sub_subject_name: '',
        consentrasion: '',
        prerequisite: '',
        class_room_id: 0
    })
    const [formModule, setFormModule] = useState(false)
    const [activeTab, setActiveTab] = useState(distinctData?.map((classData, index) => ({
        subject_id: classData?.subject_id,
        class_id: classData?.class_id,
        subject: classData?.subject,
        class: classData?.class,
        isActive: index === 0 ? true : false,
        id: index
    })))
    const config = useMemo(
        () => ({
            readonly: false,
            placeholder: 'Start typing...',
            buttons: ['bold', 'italic', 'underline', '|', 'ul', 'ol', '|', 'font', 'fontsize', 'brush', '|', 'image', 'link', '|', 'align', 'undo', 'redo'
            ],
            height: 400,
            uploader: {
                insertImageAsBase64URI: true
            }
        }),
        []
    );
    const editor = useRef(null);
    const [showNotifModul, setShowNotifModul] = useState(false)


    const handleSuccess = () => {
        setShowNotifModul(true)
        setFormModule(false)
        setModuleSubmission({
            id: 0,
            phase: '',
            subject_id: 0,
            title: '',
            class: '',
            subject: '',
            meeting_range: 0,
            total_hours: 0,
            sub_subject_name: '',
            consentrasion: '',
            prerequisite: '',
            class_room_id: 0
        })
    };


    const {
        mutate,
        error
    } = useStoreModules(handleSuccess);

    return (
        <PrivateRoute>
            <AdminLayout>
                {showNotifModul && (
                    <Toast
                        message="Modul ajar berhasil ditambahkan!"
                        onClose={() => setShowNotifModul(false)}
                        duration={4000}
                    />
                )}
                {
                    activeTab?.map((tab, i) => <button
                        key={i}
                        className={`py-2 px-4 text-sm font-medium ${tab?.isActive
                            ? 'border-b-2 border-blue-500 text-blue-600'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                        onClick={() => {
                            const filterActive = activeTab?.map((a) => ({
                                ...a,
                                isActive: i === a?.id ? true : false
                            }))
                            setActiveTab(filterActive)
                        }}
                    >
                        {tab.subject} ({tab.class})
                    </button>)
                }
                {
                    activeTab?.map((d, i) => <div key={i}>
                        {
                            d?.isActive && <div className="flex justify-between my-4">
                                <input
                                    type="text"
                                    placeholder="Cari module"
                                    className="w-100 border rounded p-2 mb-4"
                                // value={keyword}
                                // onChange={(e) => setKeyword(e.target.value)}
                                />
                                <button
                                    onClick={() => {
                                        setModuleSubmission({
                                            id: 0,
                                            phase: '',
                                            subject_id: d?.subject_id,
                                            class_room_id: d?.class_id,
                                            class: d?.class,
                                            subject: d?.subject,
                                            title: '',
                                            meeting_range: 0,
                                            total_hours: 0,
                                            sub_subject_name: '',
                                            consentrasion: '',
                                            prerequisite: '',
                                        })
                                        setFormModule(true)
                                    }}
                                    className="bg-green-500 text-white p-2 rounded m-2 flex">
                                    <Plus size={20} /> Tambah Modul Pembelajaran
                                </button>
                            </div>
                        }

                    </div>)
                }
                {
                    data?.data?.length === 0 &&
                    <p className='text-xl text-center text-red-500 mt-3'>Belum Menambahkan Modul</p>
                }
                {
                    activeTab?.filter((f) => f.isActive === true).map((g, i) => {
                        return (<Accordion
                            key={i}
                            items={data?.data.filter((d) => d?.class_room_id == g?.class_id && d?.subject_id == g.subject_id)}

                        />)
                    })

                }


                <Modal
                    title={`Tambah Modul`}
                    isOpen={formModule}
                    onClose={() => setFormModule(!formModule)}
                    actionForm={() => mutate(moduleSubmission)}

                >
                    {

                        (error as MutationError)?.response?.data?.message &&
                        <span className="text-red-300">{(error as MutationError)?.response?.data?.message}</span>
                    }
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Fase </label>
                        <select
                            value={moduleSubmission?.phase}
                            onChange={(e: {
                                target: {
                                    value: string;
                                }
                            }) => {
                                setModuleSubmission({
                                    ...moduleSubmission,
                                    phase: e?.target?.value,
                                })
                            }}
                            className="w-full border rounded px-3 py-2 mb-3"
                        >
                            <option value="">-- PILIH FASE --</option>
                            <option value="E"> E </option>
                            <option value="F"> F </option>
                        </select>
                    </div>
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Judul Modul</label>
                        <textarea
                            value={moduleSubmission?.title}
                            onChange={(e) => setModuleSubmission({
                                ...moduleSubmission,
                                title: e.target.value
                            })}
                            className="w-full border rounded px-3 py-2 mb-3"
                            placeholder="Judul Modul"
                        />
                    </div>
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Sub Materi</label>
                        <textarea
                            value={moduleSubmission?.sub_subject_name}
                            onChange={(e) => setModuleSubmission({
                                ...moduleSubmission,
                                sub_subject_name: e.target.value
                            })}
                            className="w-full border rounded px-3 py-2 mb-3"
                            placeholder="Sub Materi"
                        />
                    </div>
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Konsentrasi</label>
                        <textarea
                            value={moduleSubmission?.consentrasion}
                            onChange={(e) => setModuleSubmission({
                                ...moduleSubmission,
                                consentrasion: e.target.value
                            })}
                            className="w-full border rounded px-3 py-2 mb-3"
                            placeholder="Konsentrasi Keahlian"
                        />
                    </div>
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Menit / Pertemuan</label>
                        <input
                            type="number"
                            value={moduleSubmission?.meeting_range}
                            onChange={(e) => setModuleSubmission({
                                ...moduleSubmission,
                                meeting_range: parseInt(e.target.value)
                            })}
                            className="w-full border rounded px-3 py-2 mb-3"
                            placeholder="Jumlah Jam"
                        />
                    </div>
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Kali Pertemuan</label>
                        <input
                            type="number"
                            value={moduleSubmission?.total_hours}
                            onChange={(e) => setModuleSubmission({
                                ...moduleSubmission,
                                total_hours: parseInt(e.target.value)
                            })}
                            className="w-full border rounded px-3 py-2 mb-3"
                            placeholder="Kali Pertemuan"
                        />
                    </div>
                    <div className="m-2">
                        <label className="block text-sm font-medium mb-1">Prasyarat</label>
                        <JoditEditor
                            config={config}
                            ref={editor}
                            className="editor-content"
                            value={moduleSubmission?.prerequisite}
                            onChange={(newContent: string) => setModuleSubmission({
                                ...moduleSubmission,
                                prerequisite: newContent
                            })}
                        />
                    </div>
                </Modal>
            </AdminLayout>
        </PrivateRoute>
    )
}

export default CpAtp