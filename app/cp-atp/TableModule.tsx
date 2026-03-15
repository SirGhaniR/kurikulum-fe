import ConfirmDeleteModal from "@/components/ConfirmDeleteModal";
import { Delete, Edit } from "lucide-react"
import { useDestroyModules, useUpdateModules } from "./-mutation";
import { useMemo, useRef, useState } from "react";
import { ModuleSubmissionProps } from "@/types";
import Modal from "@/components/Modal";
import JoditEditor from "jodit-react";
import Toast from "@/components/Toast";
import TbodyCp from "./TbodyCp";
import TbodyAtp from "./TbodyAtp";

const TableModule = ({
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
        }
    },
    setModuleSubmission: (e: unknown) => void;
}) => {
    type MutationError = {
        response?: {
            data?: {
                message?: string
            }
        }
    };
    const [deleteModuleConfirmShow, setDeleteModuleConfirmShow] = useState(false)
    const [formModuleUpdateShow, showFormModuleUpdate] = useState(false)
    const [showNotifModul, setShowNotifModul] = useState(false)
    const [dataIdWillDeleted, setDataIdWillDeleted] = useState<number>(0);
    const [moduleSubmissionUpdate, setModuleSubmissionUpdate] = useState<ModuleSubmissionProps>({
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
    const {
        mutate: deleteModules,
    } = useDestroyModules(() => {
        setDeleteModuleConfirmShow(false)
        setDataIdWillDeleted(0)
    });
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
    const editor = useRef(null);
    const handleUpdateSuccess = () => {
        showFormModuleUpdate(false)
        setShowNotifModul(true)
        setModuleSubmissionUpdate({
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
    } = useUpdateModules(handleUpdateSuccess)

    return (
        <>
            {showNotifModul && (
                <Toast
                    message="Modul ajar berhasil diupdate!"
                    onClose={() => setShowNotifModul(false)}
                    duration={4000}
                />
            )}
            <table className="w-full" >
                <thead className="bg-slate-100">
                    <tr className="border-b text-center">
                        <td>
                            <p className="font-bold">
                                {item?.title}
                            </p>
                            <table className="my-2">
                                <thead>
                                    <tr>
                                        <td className="font-bold text-left py-2" colSpan={2}>1. Identitas Module</td>
                                    </tr>
                                    <tr className="my-4">
                                        <td className="font-bold text-left" width={200}>Nama Penyusun</td>
                                        <td className="font-bold text-left">:  {item?.teacher?.name}</td>
                                    </tr>
                                    <tr className="my-4">
                                        <td className="font-bold text-left" width={200}>Instansi</td>
                                        <td className="font-bold text-left">:  {item?.school_name}</td>
                                    </tr>
                                    <tr className="my-4">
                                        <td className="font-bold text-left" width={200}>Fase</td>
                                        <td className="font-bold text-left">:  {item?.phase}</td>
                                    </tr>
                                    <tr className="my-4">
                                        <td className="font-bold text-left" width={200}>Kelas</td>
                                        <td className="font-bold text-left">:  {item?.class_room?.name}</td>
                                    </tr>
                                    <tr className="my-4">
                                        <td className="font-bold text-left" width={200}>Mata Pelajaran</td>
                                        <td className="font-bold text-left">: {item?.sub_subject_name}</td>
                                    </tr>
                                    <tr className="my-4">
                                        <td className="font-bold text-left" width={200}>{item?.subject?.name}</td>
                                        <td className="font-bold text-left">: {item?.consentrasion}</td>
                                    </tr>
                                    <tr className="my-4">
                                        <td className="font-bold text-left" width={200}>Alokasi Waktu</td>
                                        <td className="font-bold text-left">: {item?.total_hours} Jam Pelajaran (JP) @ {item?.meeting_range} Menit</td>
                                    </tr>
                                    <tr className="my-4">
                                        <td className="font-bold text-left py-4" width={200}>Prasyarat </td>
                                        <td >
                                            : <div dangerouslySetInnerHTML={{ __html: item?.prerequisite ?? "" }} />
                                        </td>
                                    </tr>
                                </thead>
                            </table>
                        </td>
                        <td className="space-x-2">
                            <button
                                onClick={() => {
                                    setModuleSubmissionUpdate({
                                        id: item?.id,
                                        phase: item?.phase,
                                        subject_id: item?.subject_id,
                                        title: item?.title,
                                        class: item?.class_room?.name,
                                        subject: item?.subject?.name,
                                        meeting_range: item?.meeting_range,
                                        total_hours: item?.total_hours,
                                        sub_subject_name: item?.sub_subject_name,
                                        consentrasion: item?.consentrasion,
                                        prerequisite: item?.prerequisite || '',
                                        class_room_id: item?.class_room?.id
                                    })

                                    showFormModuleUpdate(true)
                                }}
                                className="px-2 py-1 bg-blue-500 text-white rounded"
                            >
                                <Edit size={20} />
                            </button>
                            <button
                                onClick={() => {
                                    setDeleteModuleConfirmShow?.(true)
                                    setDataIdWillDeleted(item?.id)
                                }}
                                className="px-2 py-1 bg-red-500 text-white rounded"
                            >
                                <Delete size={20} />
                            </button>
                        </td>
                    </tr>
                </thead>
                <TbodyCp
                    item={item}
                />
                <TbodyAtp item={item} />
            </table>
            <ConfirmDeleteModal
                isOpen={deleteModuleConfirmShow}
                onCancel={() => setDeleteModuleConfirmShow(false)}
                onConfirm={() => {
                    deleteModules(String(dataIdWillDeleted))
                }}
                loading={false}
            />
            <Modal
                title={`Update Modul`}
                isOpen={formModuleUpdateShow}
                onClose={() => showFormModuleUpdate(!formModuleUpdateShow)}
                actionForm={() => mutate(moduleSubmissionUpdate)}
            >
                {

                    (error as MutationError)?.response?.data?.message &&
                    <span className="text-red-300">{(error as MutationError)?.response?.data?.message}</span>
                }
                <div className="m-2">
                    <label className="block text-sm font-medium mb-1">Fase </label>
                    <select
                        value={moduleSubmissionUpdate?.phase}
                        onChange={(e: {
                            target: {
                                value: string;
                            }
                        }) => {
                            setModuleSubmissionUpdate({
                                ...moduleSubmissionUpdate,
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
                        value={moduleSubmissionUpdate?.title}
                        onChange={(e) => setModuleSubmissionUpdate({
                            ...moduleSubmissionUpdate,
                            title: e.target.value
                        })}
                        className="w-full border rounded px-3 py-2 mb-3"
                        placeholder="Judul Modul"
                    />
                </div>
                <div className="m-2">
                    <label className="block text-sm font-medium mb-1">Sub Materi</label>
                    <textarea
                        value={moduleSubmissionUpdate?.sub_subject_name}
                        onChange={(e) => setModuleSubmissionUpdate({
                            ...moduleSubmissionUpdate,
                            sub_subject_name: e.target.value
                        })}
                        className="w-full border rounded px-3 py-2 mb-3"
                        placeholder="Sub Materi"
                    />
                </div>
                <div className="m-2">
                    <label className="block text-sm font-medium mb-1">Konsentrasi</label>
                    <textarea
                        value={moduleSubmissionUpdate?.consentrasion}
                        onChange={(e) => setModuleSubmissionUpdate({
                            ...moduleSubmissionUpdate,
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
                        value={moduleSubmissionUpdate?.meeting_range}
                        onChange={(e) => setModuleSubmissionUpdate({
                            ...moduleSubmissionUpdate,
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
                        value={moduleSubmissionUpdate?.total_hours}
                        onChange={(e) => setModuleSubmissionUpdate({
                            ...moduleSubmissionUpdate,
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
                        value={moduleSubmissionUpdate?.prerequisite}
                        onChange={(newContent: string) => setModuleSubmissionUpdate({
                            ...moduleSubmissionUpdate,
                            prerequisite: newContent
                        })}
                    />
                </div>
            </Modal>
        </>
    )
}

export default TableModule