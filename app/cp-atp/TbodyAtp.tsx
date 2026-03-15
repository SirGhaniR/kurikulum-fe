import Modal from '@/components/Modal';
import { LearningObjectiveProps, LearningSessionProps } from '@/types';
import JoditEditor from 'jodit-react';
import { Delete, Edit, Plus } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { useDestroyLearningSession, useStoreLearningSession, useUpdateLearningSession } from './-mutation';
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
        setLearningSession({
            id: 0,
            module_id: item?.id,
            title: '',
            duration: 0
        })
    };
    const editor = useRef(null);

    const {
        mutate,
        error
    } = useStoreLearningSession(handleSuccess);
    const { mutate: deleteLearningSession } = useDestroyLearningSession(handleSuccess)
    const { mutate: updateLearningSession } = useUpdateLearningSession(handleSuccess)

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
                                                    // setFormLearningObjectiveShow(true)
                                                    // setLearningObjective({
                                                    //     id: 0,
                                                    //     learning_session_id: sesi?.id,
                                                    //     description: ''
                                                    // })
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
                                                                        className="editor-content"
                                                                        dangerouslySetInnerHTML={{ __html: atp?.description ?? "" }} />
                                                                </td>
                                                                <td className=" w-20 text-center">
                                                                    <button
                                                                        onClick={() => {
                                                                            // setFormLearningObjectiveShow(true)
                                                                            // setLearningObjective({
                                                                            //     id: atp?.id,
                                                                            //     learning_session_id: sesi?.id,
                                                                            //     description: atp?.description
                                                                            // })
                                                                        }}
                                                                        className="px-2 py-1 bg-blue-500 text-white rounded"
                                                                    >
                                                                        <Edit size={20} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => {
                                                                            // setDeleteLearningObjectiveShow(true)
                                                                            // setDataIdLearningObjectiveWillDeleted(atp?.id)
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
                                                    // setFormMaterialShow(true)
                                                    // setMaterials({
                                                    //     id: 0,
                                                    //     learning_session_id: sesi?.id,
                                                    //     description: ''
                                                    // })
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
                                                                        className="editor-content"
                                                                        dangerouslySetInnerHTML={{ __html: materials?.description ?? "" }} />
                                                                </td>
                                                                <td className=" w-20 text-center">
                                                                    <button
                                                                        onClick={() => {
                                                                            // setMaterials({
                                                                            //     id: materials?.id,
                                                                            //     learning_session_id: sesi?.id,
                                                                            //     description: materials?.description
                                                                            // })
                                                                            // setFormMaterialShow(true)
                                                                        }}
                                                                        className="px-2 py-1 bg-blue-500 text-white rounded"
                                                                    >
                                                                        <Edit size={20} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => {
                                                                            // setDeleteMaterialShow(true)
                                                                            // setDataIdMaterialWillDeleted(materials?.id)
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
                                                    // setFormActivityShow(true)
                                                    // setActivity({
                                                    //     id: 0,
                                                    //     learning_session_id: sesi?.id,
                                                    //     activity_type: '',
                                                    //     description: ''
                                                    // })
                                                }}
                                                className="bg-green-300 text-white p-1 rounded m-1 flex">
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
                                                sesi?.activity && sesi?.activity?.length > 0 && sesi?.activity?.map((activities: LearningObjectiveProps) => (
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
                                                                            // setactivities({
                                                                            //     id: activities?.id,
                                                                            //     learning_session_id: sesi?.id,
                                                                            //     description: activities?.description
                                                                            // })
                                                                            // setFormactivitieshow(true)
                                                                        }}
                                                                        className="px-2 py-1 bg-blue-500 text-white rounded"
                                                                    >
                                                                        <Edit size={20} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => {
                                                                            // setDeleteactivitieshow(true)
                                                                            // setDataIdMaterialWillDeleted(activities?.id)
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
        </tbody>
    )
}

export default TbodyAtp