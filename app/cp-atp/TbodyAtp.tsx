import Modal from '@/components/Modal';
import { ActivityProps, LearningObjectiveProps, LearningSessionProps, MaterialsProps } from '@/types';
import JoditEditor from 'jodit-react';
import { Delete, Edit, Plus } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import {
    useDestroyActivity,
    useDestroyActivityAssesment,
    useDestroyLearningObjective,
    useDestroyLearningSession,
    useDestroyMaterial,
    useStoreActivity,
    useStoreActivityAssesment,
    useStoreLearningObjective,
    useStoreLearningSession,
    useStoreMaterial,
    useUpdateActivity,
    useUpdateActivityAssesment,
    useUpdateLearningObjective,
    useUpdateLearningSession,
    useUpdateMaterial
} from './-mutation';
import { AxiosError } from 'axios';
import ConfirmDeleteModal from '@/components/ConfirmDeleteModal';

const TbodyAtp = ({
    item
}: {
    item: {
        subject_id: number;
        id: number;
        title: string;
        consentrasion: string;
        school_name: string;
        phase: string;
        total_hours: number;
        meeting_range: number;
        sub_subject_name: string;
        prerequisite?: string;
        class_room: {
            id: number;
            name: string;
        };
        teacher: {
            name: string;
        };
        subject: {
            name: string;
        };
        sesi?: []
    }
}) => {

    const [formSessionLearningShow, setFormSessionLearningShow] = useState(false)
    const [deleteSessionLearningShow, setDeleteSessionLearningShow] = useState(false)
    const [dataIdSessionLearningWillDeleted, setDataIdSessionLearningWillDeleted] = useState(0);
    const [learningSession, setLearningSession] = useState<LearningSessionProps>({
        id: 0,
        module_id: item?.id,
        title: '',
        duration: 0
    })

    const [formLearningObjectiveShow, setFormLearningObjectiveShow] = useState(false)
    const [deleteLearningObjectiveShow, setDeleteLearningObjectiveShow] = useState(false)
    const [dataIdLearningObjectiveWillDeleted, setDataIdLearningObjectiveWillDeleted] = useState(0);
    const [learningObjective, setLearningObjective] = useState<LearningObjectiveProps>({
        id: 0,
        learning_session_id: 0,
        description: ''
    })

    const [formMaterialsShow, setFormMaterialShow] = useState(false)
    const [deleteMaterialShow, setDeleteMaterialShow] = useState(false)
    const [dataIdMaterialWillDeleted, setDataIdMaterialWillDeleted] = useState(0);
    const [materials, setMaterials] = useState<MaterialsProps>({
        id: 0,
        learning_session_id: 0,
        description: ''
    })

    const [formActivityShow, setFormActivityShow] = useState(false)
    const [activityDeleteConfirmShow, setActivityDeleteConfirmShow] = useState(false)
    const [dataIdActivityWillDeleted, setDataIdActivityWillDeleted] = useState(0);
    const [activity, setActivity] = useState<ActivityProps>({
        id: 0,
        learning_session_id: 0,
        activity_type: '',
        description: ''
    })

    const [formAssesmentShow, setFormAssesmentShow] = useState(false)
    const [activityAssesmentDeleteConfirmShow, setAssesmentDeleteConfirmShow] = useState(false)
    const [dataIdAssesmentWillDeleted, setDataIdAssesmentWillDeleted] = useState(0);
    const [assesmentForm, setAssesmentForm] = useState({
        id: 0,
        learning_session_id: 0,
        description: ''
    })

    const config = useMemo(
        () => ({
            readonly: false,
            placeholder: 'Start typing...',
            buttons: ['bold', 'italic', 'underline', '|', 'ul', 'ol', '|', 'font', 'fontsize', 'brush', '|', 'image', 'link', '|', 'align', 'undo', 'redo'
            ],
            height: 400,
            uploader: {
                insertImageAsBase64URI: true
            },
            toolbarButtonSize: 'small' as const,
        }),
        []
    );

    const handleSuccess = () => {
        setDeleteSessionLearningShow(false)
        setFormSessionLearningShow(false)
        setFormLearningObjectiveShow(false)
        setDeleteLearningObjectiveShow(false)
        setFormMaterialShow(false)
        setDeleteMaterialShow(false)
        setFormActivityShow(false)
        setActivityDeleteConfirmShow(false)
        setFormAssesmentShow(false)
        setAssesmentDeleteConfirmShow(false)
    };
    const editor = useRef(null);

    const {
        mutate,
        error
    } = useStoreLearningSession(handleSuccess);
    const { mutate: deleteLearningSession } = useDestroyLearningSession(handleSuccess)
    const { mutate: updateLearningSession } = useUpdateLearningSession(handleSuccess)

    const {
        mutate: submissionLearningObejctive,
        error: errorLearningObjective
    } = useStoreLearningObjective(handleSuccess);
    const { mutate: deleteLearningObejctive } = useDestroyLearningObjective(handleSuccess)
    const { mutate: updateLearningObejctive } = useUpdateLearningObjective(handleSuccess)

    const {
        mutate: mutateMaterials,
        error: errorMaterials
    } = useStoreMaterial(handleSuccess);
    const { mutate: deleteMaterial } = useDestroyMaterial(handleSuccess)
    const { mutate: updateMaterial } = useUpdateMaterial(handleSuccess)

    const {
        mutate: mutateActivity,
        error: errorActivity
    } = useStoreActivity(handleSuccess);
    const { mutate: deleteActivity } = useDestroyActivity(handleSuccess)
    const { mutate: updateActivity } = useUpdateActivity(handleSuccess)

    const {
        mutate: mutateActivityAssesment,
        error: errorActivityAssesment
    } = useStoreActivityAssesment(handleSuccess);
    const { mutate: deleteActivityAssesment } = useDestroyActivityAssesment(handleSuccess)
    const { mutate: updateActivityAssesment } = useUpdateActivityAssesment(handleSuccess)



    return (
        <tbody>
            <tr>
                <td className="py-4 font-bold">B. Alur Tujuan Pembelajaran</td>
                <td className="py-4 font-bold">
                    <button
                        onClick={() => {
                            setFormSessionLearningShow(true)
                            setLearningSession({
                                id: 0,
                                module_id: item?.id,
                                title: '',
                                duration: 0
                            })
                        }}
                        className="bg-green-500 text-white p-2 rounded m-1 flex">
                        <Plus size={20} /> Sesi
                    </button>
                </td>
            </tr>
            <tr>
                <td colSpan={3}>
                    Berikut adalah detail tujuan Pembelajaran untuk setiap sesi, beserta estimasi waktu dan aktivitas yang direkomendasikan:
                </td>
            </tr>
            <tr>
                <td colSpan={3}>
                    <ConfirmDeleteModal
                        isOpen={deleteSessionLearningShow}
                        onCancel={() => setDeleteSessionLearningShow(false)}
                        onConfirm={() => {
                            deleteLearningSession(String(dataIdSessionLearningWillDeleted))
                        }}
                        loading={false}
                    />
                </td>
            </tr>
            <tr>
                <td colSpan={3}>
                    <ConfirmDeleteModal
                        isOpen={deleteLearningObjectiveShow}
                        onCancel={() => setDeleteLearningObjectiveShow(false)}
                        onConfirm={() => {
                            deleteLearningObejctive(String(dataIdLearningObjectiveWillDeleted))
                        }}
                        loading={false}
                    />
                </td>
            </tr>
            <tr>
                <td colSpan={3}>
                    <ConfirmDeleteModal
                        isOpen={deleteMaterialShow}
                        onCancel={() => setDeleteMaterialShow(false)}
                        onConfirm={() => {
                            deleteMaterial(String(dataIdMaterialWillDeleted))
                        }}
                        loading={false}
                    />
                </td>
            </tr>
            <tr>
                <td colSpan={3}>
                    <ConfirmDeleteModal
                        isOpen={activityDeleteConfirmShow}
                        onCancel={() => setActivityDeleteConfirmShow(false)}
                        onConfirm={() => {
                            deleteActivity(String(dataIdActivityWillDeleted))
                        }}
                        loading={false}
                    />
                </td>
            </tr>
            <tr>
                <td colSpan={3}>
                    <ConfirmDeleteModal
                        isOpen={activityAssesmentDeleteConfirmShow}
                        onCancel={() => setAssesmentDeleteConfirmShow(false)}
                        onConfirm={() => {
                            deleteActivityAssesment(String(dataIdAssesmentWillDeleted))
                        }}
                        loading={false}
                    />
                </td>
            </tr>
            <tr>
                <td className="py-4" colSpan={2}>
                    {
                        item?.sesi?.length === 0 && <div className='text-center'>
                            <i className="text-red-500  text-xl">Belum ada sesi yang ditambahkan</i>
                        </div>
                    }
                    {
                        item?.sesi && item?.sesi.length > 0 && item?.sesi.map((sesi: LearningSessionProps) => (
                            <table key={sesi?.id} className="w-full my-2 border-b-2">
                                <tbody>
                                    <tr >
                                        <td className="p-2">
                                            <div
                                                className="editor-content"
                                                dangerouslySetInnerHTML={{ __html: sesi?.title ?? "" }} />
                                        </td>
                                        <td className=" w-20 text-center">
                                            <button
                                                onClick={() => {
                                                    setFormSessionLearningShow(true)
                                                    setLearningSession({
                                                        id: sesi?.id,
                                                        module_id: item?.id,
                                                        title: sesi?.title,
                                                        duration: sesi?.duration
                                                    })
                                                }}
                                                className="px-2 py-1 bg-blue-500 text-white rounded"
                                            >
                                                <Edit size={20} />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setDeleteSessionLearningShow(true)
                                                    setDataIdSessionLearningWillDeleted(sesi?.id)
                                                }}
                                                className="px-2 py-1 bg-red-500 text-white rounded"
                                            >
                                                <Delete size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-2">
                                            <i>Durasi: {sesi?.duration} Jam Pelajaran (JP) </i>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 font-bold">Tujuan Pembelajaran</td>
                                        <td>
                                            <button
                                                onClick={() => {
                                                    setFormLearningObjectiveShow(true)
                                                    setLearningObjective({
                                                        id: 0,
                                                        learning_session_id: sesi?.id,
                                                        description: '',
                                                    })
                                                }}
                                                className="bg-green-500 text-white p-1 rounded m-1 flex">
                                                <Plus size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-2">
                                            {
                                                sesi?.atp?.length === 0 && <div className='text-center'>
                                                    <i className="text-red-500">Belum ada tujuan pembelajaran yang ditambahkan</i>
                                                </div>
                                            }
                                            {
                                                sesi?.atp && sesi?.atp?.length > 0 && sesi?.atp?.map((atp: LearningObjectiveProps) => (
                                                    <table key={atp?.id} className="w-full mb-2">
                                                        <tbody>
                                                            <tr>
                                                                <td className="p-2">
                                                                    <div
                                                                        className="editor-content pl-4"
                                                                        dangerouslySetInnerHTML={{ __html: atp?.description ?? "" }} />
                                                                </td>
                                                                <td className="w-20 text-center">
                                                                    <button
                                                                        onClick={() => {
                                                                            setFormLearningObjectiveShow(true)
                                                                            setLearningObjective({
                                                                                id: atp?.id,
                                                                                learning_session_id: sesi?.id,
                                                                                description: atp?.description
                                                                            })
                                                                        }}
                                                                        className="px-2 py-1 bg-blue-500 text-white rounded"
                                                                    >
                                                                        <Edit size={20} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => {
                                                                            setDeleteLearningObjectiveShow(true)
                                                                            setDataIdLearningObjectiveWillDeleted(atp?.id)
                                                                        }}
                                                                        className="px-2 py-1 bg-red-500 text-white rounded"
                                                                    >
                                                                        <Delete size={20} />
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                ))
                                            }
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 font-bold">Materi Pokok:</td>
                                        <td>
                                            <button
                                                onClick={() => {
                                                    setFormMaterialShow(true)
                                                    setMaterials({
                                                        id: 0,
                                                        learning_session_id: sesi?.id,
                                                        description: ''
                                                    })
                                                }}
                                                className="bg-green-500 text-white p-1 rounded m-1 flex">
                                                <Plus size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-2">
                                            {
                                                sesi?.materials?.length === 0 && <div className='text-center'>
                                                    <i className="text-red-500">
                                                        Belum ada materi pokok yang ditambahkan</i>
                                                </div>
                                            }
                                            {
                                                sesi?.materials && sesi?.materials?.length > 0 && sesi?.materials?.map((materials: LearningObjectiveProps) => (
                                                    <table key={materials?.id} className="w-full mb-2">
                                                        <tbody>
                                                            <tr>
                                                                <td className="p-2">
                                                                    <div
                                                                        className="editor-content pl-4"
                                                                        dangerouslySetInnerHTML={{ __html: materials?.description ?? "" }} />
                                                                </td>
                                                                <td className=" w-20 text-center">
                                                                    <button
                                                                        onClick={() => {
                                                                            setMaterials({
                                                                                id: materials?.id,
                                                                                learning_session_id: sesi?.id,
                                                                                description: materials?.description
                                                                            })
                                                                            setFormMaterialShow(true)
                                                                        }}
                                                                        className="px-2 py-1 bg-blue-500 text-white rounded"
                                                                    >
                                                                        <Edit size={20} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => {
                                                                            setDeleteMaterialShow(true)
                                                                            setDataIdMaterialWillDeleted(materials?.id)
                                                                        }}
                                                                        className="px-2 py-1 bg-red-500 text-white rounded"
                                                                    >
                                                                        <Delete size={20} />
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                ))
                                            }
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 font-bold">Aktivitas Belajar:</td>
                                        <td>
                                            <button
                                                onClick={() => {
                                                    setFormActivityShow(true)
                                                    setActivity({
                                                        id: 0,
                                                        learning_session_id: sesi?.id,
                                                        activity_type: '',
                                                        description: ''
                                                    })
                                                }}
                                                className="bg-green-500 text-white p-1 rounded m-1 flex">
                                                <Plus size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-2">
                                            {
                                                sesi?.activity?.length === 0 && <div className='text-center'>
                                                    <i className="text-red-500">Belum ada aktivitas pembelajaran yang ditambahkan</i>
                                                </div>
                                            }
                                            {
                                                sesi?.activity && sesi?.activity?.length > 0 && sesi?.activity?.map((activities: ActivityProps) => (
                                                    <table key={activities?.id} className="w-full mb-2">
                                                        <tbody>
                                                            <tr>
                                                                <td className="p-2">
                                                                    <div
                                                                        className="editor-content"
                                                                        dangerouslySetInnerHTML={{ __html: activities?.description ?? "" }} />
                                                                </td>
                                                                <td className=" w-20 text-center">
                                                                    <button
                                                                        onClick={() => {
                                                                            setActivity({
                                                                                id: activities?.id,
                                                                                learning_session_id: sesi?.id,
                                                                                description: activities?.description,
                                                                                activity_type: activities?.activity_type
                                                                            })
                                                                            setFormActivityShow(true)
                                                                        }}
                                                                        className="px-2 py-1 bg-blue-500 text-white rounded"
                                                                    >
                                                                        <Edit size={20} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => {
                                                                            setActivityDeleteConfirmShow(true)
                                                                            setDataIdActivityWillDeleted(activities?.id)
                                                                        }}
                                                                        className="px-2 py-1 bg-red-500 text-white rounded"
                                                                    >
                                                                        <Delete size={20} />
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                ))
                                            }
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 font-bold">Assesmen:</td>
                                        <td>
                                            <button
                                                onClick={() => {
                                                    setFormAssesmentShow(true)
                                                    setAssesmentForm({
                                                        id: 0,
                                                        learning_session_id: sesi?.id,
                                                        description: ''
                                                    })
                                                }}
                                                className="bg-green-500 text-white p-1 rounded m-1 flex">
                                                <Plus size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-2">
                                            {
                                                sesi?.assesment?.length === 0 && <div className='text-center'>
                                                    <i className="text-red-500">Belum ada aktivitas pembelajaran yang ditambahkan</i>
                                                </div>
                                            }
                                            {
                                                sesi?.assesment && sesi?.assesment?.length > 0 && sesi?.assesment?.map((assement: LearningObjectiveProps) => (
                                                    <table key={assement?.id} className="w-full mb-2">
                                                        <tbody>
                                                            <tr>
                                                                <td className="p-2">
                                                                    <div
                                                                        className="editor-content"
                                                                        dangerouslySetInnerHTML={{ __html: assement?.description ?? "" }} />
                                                                </td>
                                                                <td className=" w-20 text-center">
                                                                    <button
                                                                        onClick={() => {
                                                                            setAssesmentForm({
                                                                                id: assement?.id,
                                                                                learning_session_id: sesi?.id,
                                                                                description: assement?.description,
                                                                            })
                                                                            setFormAssesmentShow(true)
                                                                        }}
                                                                        className="px-2 py-1 bg-blue-500 text-white rounded"
                                                                    >
                                                                        <Edit size={20} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => {
                                                                            setAssesmentDeleteConfirmShow(true)
                                                                            setDataIdAssesmentWillDeleted(assement?.id)
                                                                        }}
                                                                        className="px-2 py-1 bg-red-500 text-white rounded"
                                                                    >
                                                                        <Delete size={20} />
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                ))
                                            }
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        ))
                    }
                </td>
            </tr>
            <tr>
                <td colSpan={3}>
                    <Modal
                        title={learningSession?.id === 0 ? "Tambah Sesi Pembelajaran" : "Update Sesi Pembelajaran"}
                        isOpen={formSessionLearningShow}
                        onClose={() => setFormSessionLearningShow(!formSessionLearningShow)}
                        actionForm={() => learningSession?.id === 0 ? mutate(learningSession) : updateLearningSession(learningSession)}
                    >
                        {
                            learningSession.id === 0 ?
                                (error as AxiosError<{ message: string }>)?.response?.data?.message &&
                                <span className="text-red-300">{(error as AxiosError<{ message: string }>)?.response?.data?.message}</span> : null
                        }
                        <div className="m-2">
                            <label className="block text-sm font-medium mb-1">Judul Sesi</label>
                            <JoditEditor
                                config={config}
                                ref={editor}
                                value={learningSession?.title}
                                onChange={(newContent: string) => setLearningSession({
                                    ...learningSession,
                                    title: newContent
                                })}
                            />
                        </div>

                        <div className="m-2">
                            <label className="block text-sm font-medium mb-1">Durasi / Jam Pelajaran (JP)</label>
                            <input
                                type="number"
                                value={learningSession?.duration}
                                onChange={(e) => setLearningSession({
                                    ...learningSession,
                                    duration: parseInt(e.target.value)
                                })}
                                className="w-full border rounded px-3 py-2 mb-3"
                                placeholder="Durasi / Jam Pelajaran (JP)"
                            />
                        </div>
                    </Modal>
                </td>
            </tr>
            <tr>
                <td colSpan={3}>
                    <Modal
                        title={learningObjective?.id === 0 ? "Tambah Tujuan Pembelajaran" : "Update Tujuan Pembelajaran"}
                        isOpen={formLearningObjectiveShow}
                        onClose={() => setFormLearningObjectiveShow(!formLearningObjectiveShow)}
                        actionForm={() => {
                            if (learningObjective?.id === 0) {
                                submissionLearningObejctive(learningObjective)
                            } else {
                                updateLearningObejctive(learningObjective)
                            }
                        }}
                    >
                        {
                            learningObjective?.id === 0 ?
                                (errorLearningObjective as AxiosError<{ message: string }>)?.response?.data?.message &&
                                <span className="text-red-300">{(errorLearningObjective as AxiosError<{ message: string }>)?.response?.data?.message}</span> : null
                        }

                        <div className="m-2">
                            <label className="block text-sm font-medium mb-1">Judul Sesi</label>
                            <JoditEditor
                                config={config}
                                ref={editor}
                                value={learningObjective?.description}
                                onChange={(newContent: string) => setLearningObjective({
                                    ...learningObjective,
                                    description: newContent
                                })}
                            />
                        </div>
                    </Modal>
                </td>
            </tr>
            <tr>
                <td colSpan={3}>
                    <Modal
                        title={materials?.id === 0 ? "Tambah Materi Pokok" : "Update Materi Pokok"}
                        isOpen={formMaterialsShow}
                        onClose={() => setFormMaterialShow(!formMaterialsShow)}
                        actionForm={() => {
                            if (materials?.id === 0) {
                                mutateMaterials(materials)
                            } else {
                                updateMaterial(materials)
                            }
                        }}
                    >
                        {
                            materials.id === 0 ?
                                (errorMaterials as AxiosError<{ message: string }>)?.response?.data?.message &&
                                <span className="text-red-300">{(errorMaterials as AxiosError<{ message: string }>)?.response?.data?.message}</span> : null
                        }

                        <div className="m-2">
                            <label className="block text-sm font-medium mb-1">MATERI</label>
                            <JoditEditor
                                config={config}
                                ref={editor}
                                value={materials?.description}
                                onChange={(newContent: string) => setMaterials({
                                    ...materials,
                                    description: newContent
                                })}
                            />
                        </div>
                    </Modal>
                </td>
            </tr>
            <tr>
                <td colSpan={3}>
                    <Modal
                        title={activity?.id === 0 ? "Tambah Aktivitas Pembelajaran" : "Update Aktivitas Pembelajaran"}
                        isOpen={formActivityShow}
                        onClose={() => setFormActivityShow(!formActivityShow)}
                        actionForm={() => {
                            if (activity?.id === 0) {
                                mutateActivity(activity);
                            } else {
                                updateActivity(activity);
                            }
                        }}
                    >
                        {
                            activity.id === 0 ?
                                (errorActivity as AxiosError<{ message: string }>)?.response?.data?.message &&
                                <span className="text-red-300">{(errorActivity as AxiosError<{ message: string }>)?.response?.data?.message}</span> : null
                        }
                        <div className="m-2">
                            <label className="block text-sm font-medium mb-1">Pilih Mapel / Kelas </label>
                            <select
                                value={activity?.activity_type}
                                onChange={(e: {
                                    target: {
                                        value: string;
                                    }
                                }) => {
                                    setActivity({
                                        ...activity,
                                        activity_type: e.target.value
                                    })
                                }}
                                className="w-full border rounded px-3 py-2 mb-3"
                            >
                                <option value="">-- Pilih Tipe Aktivitas Belajar --</option>
                                <option value="diskusi">-- Diskusi --</option>
                                <option value="praktikum">-- Praktikum --</option>
                                <option value="simulasi">-- Simulasi --</option>
                                <option value="presentasi">-- Presentasi --</option>

                            </select>
                        </div>

                        <div className="m-2">
                            <label className="block text-sm font-medium mb-1">Deskripsi</label>
                            <textarea
                                value={activity?.description}
                                onChange={(e) => setActivity({
                                    ...activity,
                                    description: e.target.value
                                })}
                                className="w-full border rounded px-3 py-2 mb-3"
                                placeholder="Deskripsi Aktivitas"
                            />
                        </div>
                    </Modal>
                </td>
            </tr>
            <tr>
                <td colSpan={3}>
                    <Modal
                        title={assesmentForm?.id === 0 ? "Tambah Assesment" : "Update Assesment"}
                        isOpen={formAssesmentShow}
                        onClose={() => setFormAssesmentShow(!formAssesmentShow)}
                        actionForm={() => {
                            if (assesmentForm?.id === 0) {
                                mutateActivityAssesment(assesmentForm);
                            } else {
                                updateActivityAssesment(assesmentForm);
                            }
                        }}
                    >
                        {
                            assesmentForm.id === 0 ?
                                (errorActivityAssesment as AxiosError<{ message: string }>)?.response?.data?.message &&
                                <span className="text-red-300">{(errorActivityAssesment as AxiosError<{ message: string }>)?.response?.data?.message}</span> : null
                        }
                        <div className="m-2">
                            <label className="block text-sm font-medium mb-1">Deskripsi</label>
                            <textarea
                                value={assesmentForm?.description}
                                onChange={(e) => setAssesmentForm({
                                    ...assesmentForm,
                                    description: e.target.value
                                })}
                                className="w-full border rounded px-3 py-2 mb-3"
                                placeholder="Deskripsi assesmen"
                            />
                        </div>
                    </Modal>
                </td>
            </tr>
        </tbody>
    )
}

export default TbodyAtp