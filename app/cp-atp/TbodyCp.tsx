import Modal from "@/components/Modal"
import { CpProps } from "@/types"
import JoditEditor from "jodit-react"
import { Delete, Edit, Plus } from "lucide-react"
import { useMemo, useRef, useState } from "react"
import { useDestroyCp, useStoreCp, useUpdateCp } from "./-mutation"
import { AxiosError } from "axios"
import ConfirmDeleteModal from "@/components/ConfirmDeleteModal"

const TbodyCp = ({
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
        cp?: CpProps[]
    }
}) => {

    const [formCpShow, setFormCpShow] = useState(false)
    const [deleteModuleConfirmShow, setDeleteModuleConfirmShow] = useState(false)
    const [dataIdWillDeleted, setDataIdWillDeleted] = useState(0);

    const [cpForm, setCpForm] = useState<CpProps>({
        id: 0,
        module_id: item?.id,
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
    const editor = useRef(null);

    const handleSuccess = () => {
        setFormCpShow(false)
        setCpForm({
            ...cpForm,
            id: 0,
            description: ''
        })
    };
    const handleDeleteSuccess = () => {
        setDeleteModuleConfirmShow(false)
        setCpForm({
            ...cpForm,
            id: 0,
            description: ''
        })
    };

    const {
        mutate,
        error
    } = useStoreCp(handleSuccess);
    const {
        mutate: deleteModules,
    } = useDestroyCp(handleDeleteSuccess);
    const {
        mutate: updateCp,
    } = useUpdateCp(handleSuccess);

    return (
        <tbody>
            <tr>
                <td className="py-4 font-bold">A. Capaian Pembelajaran</td>
                <td>
                    <button
                        onClick={() => {
                            setFormCpShow(true)
                            setCpForm({
                                ...cpForm,
                                id: 0,
                                description: ''
                            })
                        }}
                        className="bg-green-500 text-white p-1 rounded m-1 flex">
                        <Plus size={20} />
                    </button>
                </td>
            </tr>
            <tr>
                <td colSpan={2}>
                    Setelah menyelesaikan modul ini, peserta didik diharapkan mampu:
                </td>
            </tr>
            {
                item.cp && item.cp.length > 0 ? item.cp.map((cp: CpProps) => <tr key={cp?.id}>
                    <td>
                        <div
                            className="editor-content p-6"
                            dangerouslySetInnerHTML={{ __html: cp?.description ?? "" }} />
                    </td>
                    <td>
                        <button
                            onClick={() => {
                                setFormCpShow(true)
                                setCpForm({
                                    id: cp?.id,
                                    module_id: item?.id,
                                    description: cp?.description
                                })
                            }}
                            className="px-2 py-1 bg-blue-500 text-white rounded"
                        >
                            <Edit size={20} />
                        </button>
                        <button
                            onClick={() => {
                                setDeleteModuleConfirmShow(true)
                                setDataIdWillDeleted(cp?.id)
                            }}
                            className="px-2 py-1 bg-red-500 text-white rounded"
                        >
                            <Delete size={20} />
                        </button>
                    </td>
                </tr>) : <tr>
                    <td colSpan={2}>
                        <div className="text-center my-4">
                            <i className="text-red-500 text-align-center text-xl">  belum ada capaian yang ditambahkan!</i>
                        </div>
                    </td>
                </tr>
            }
            <tr>
                <td colSpan={3}>
                    <ConfirmDeleteModal
                        isOpen={deleteModuleConfirmShow}
                        onCancel={() => setDeleteModuleConfirmShow(false)}
                        onConfirm={() => deleteModules(String(dataIdWillDeleted))}
                        loading={false}
                    />
                </td>
            </tr>
            <tr>
                <td colSpan={3}>
                    <Modal
                        title={cpForm?.id === 0 ? "Tambah Capaian Pembelajaran" : "Update Capaian Pembelajaran"}
                        isOpen={formCpShow}
                        onClose={() => setFormCpShow(!formCpShow)}
                        actionForm={() => cpForm?.id === 0 ? mutate(cpForm) : updateCp(cpForm)}
                    >
                        {
                            cpForm.id === 0 ?
                                (error as AxiosError<{ message: string }>)?.response?.data?.message &&
                                <span className="text-red-300">{(error as AxiosError<{ message: string }>)?.response?.data?.message}</span> : null
                        }
                        <div className="m-2">
                            <label className="block text-sm font-medium mb-1">Deskripsi</label>
                            <JoditEditor
                                config={config}
                                ref={editor}
                                value={cpForm?.description}
                                onChange={(newContent: string) => setCpForm({
                                    ...cpForm,
                                    description: newContent
                                })}
                            />
                        </div>
                    </Modal>
                </td>
            </tr>
        </tbody>
    )
}

export default TbodyCp