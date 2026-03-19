'use client'

import Modal from '@/components/Modal'
import { UploadImagePayload, UploadImageResultPayload } from '@/types'
import { Copy, Plus } from 'lucide-react'
import { useState } from 'react'
import { useFetchUploadImage, useStoreUploadImage } from './-mutation'
import Toast from '@/components/Toast'
import Image from 'next/image'
import { AxiosError } from 'axios'

const UploadImageQuestion = () => {
    const [uploadImage, setUploadImage] = useState<UploadImagePayload>({
        id: 0,
        path_url: null,
        name: '',
    })
    const [uploadImageShow, setUploadImageShow] = useState(false)
    const [showSuccess, setShowSuccess] = useState({
        submitUpload: false,
        copyUrl: false,
        updateUpload: false,
    });

    const onSuccess = () => {
        setUploadImage({
            id: 0,
            path_url: null,
            name: ''
        })
        setUploadImageShow(false)
        setShowSuccess({
            ...showSuccess,
            submitUpload: true
        })
    }
    const { mutate, error } = useStoreUploadImage(onSuccess)
    const { data } = useFetchUploadImage()

    const uploadImageSubmit = async () => {
        if (!uploadImage.path_url) return

        const formData = new FormData()

        formData.append('name', uploadImage.name)

        formData.append('path_url', uploadImage.path_url as File)
        console.log([...formData.entries()])
        mutate(formData)
    }

    return (
        <div className="space-y-6 p-3">
            <div className="flex justify-between">
                <input
                    type="text"
                    placeholder="Cari Gambar..."
                    className="w-100 border rounded p-2 mb-4"
                // value={keyword}
                // onChange={(e) => setKeyword(e.target.value)}
                />
                <button
                    onClick={() => {
                        setUploadImage({
                            id: 0,
                            path_url: null,
                            name: ''
                        })
                        setUploadImageShow(true)
                    }}
                    className="bg-green-500 text-white p-2 rounded m-2 flex">
                    <Plus size={20} /> Tambah Gambar
                </button>
            </div>

            {showSuccess?.copyUrl && (
                <Toast
                    message="url gambar berhasil disalin!"
                    onClose={() => {
                        setShowSuccess({ ...showSuccess, copyUrl: false })
                    }}
                    duration={4000}
                />
            )}

            <table className="w-full" >
                <thead className="bg-slate-100  border-collapse">
                    <tr className="border-b text-center">
                        <th> No. </th>
                        <th> Nama Gambar</th>
                        <th> Di upload Oleh</th>
                        <th> Gambar</th>
                        <td className="space-x-2"></td>
                    </tr>
                </thead>

                <tbody className=''>
                    {
                        data?.data?.length > 0 &&
                        data?.data?.map((image: UploadImageResultPayload, index: number) => <tr
                            className='text-center'
                            key={image?.id}>
                            <td>{index + 1}</td>
                            <td>{image?.name ?? "belum diberi nama"}</td>
                            <td>{image?.teacher}</td>
                            <td>
                                <Image
                                    className='text-center'
                                    src={image.path_url} alt={image?.name}
                                    width={200}
                                    height={200}
                                /></td>
                            <td>
                                <button
                                    onClick={async () => {
                                        try {
                                            await navigator.clipboard.writeText(image.path_url)
                                            setShowSuccess({ ...showSuccess, copyUrl: true })

                                        } catch (error) {
                                            console.error('Gagal menyalin text', error)
                                        }
                                    }}
                                    className='bg-green-500 text-white p-2 rounded'>
                                    <Copy size={20} />
                                </button>
                            </td>
                        </tr>)
                    }
                </tbody>
            </table>

            <Modal
                title={uploadImage?.id === 0 ? "Upload gambar Ulangan Harian" : "Update Upload gambar Soal Ulangan Harian"}
                isOpen={uploadImageShow}
                onClose={() => setUploadImageShow(!uploadImageShow)}
                actionForm={() => uploadImageSubmit()}

            >
                {
                    error && (
                        <span className="text-red-300">
                            {(error as AxiosError<{ message?: string }>)?.response?.data?.message || 'An unexpected error occurred'}
                        </span>
                    )
                }

                <div className="m-2">
                    <label className="block text-sm font-medium mb-1">Nama Gambar</label>
                    <input
                        type="text"
                        value={uploadImage?.name}
                        onChange={(e) => setUploadImage({
                            ...uploadImage,
                            name: e.target.value
                        })}
                        className="w-full border rounded px-3 py-2 mb-3"
                        placeholder="Nama Gambar"
                    />
                </div>
                <div className="m-2">
                    <label className="block text-sm font-medium mb-1">Score</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const file = e.target?.files?.[0] ?? null

                            setUploadImage((prev) => ({
                                ...prev,
                                path_url: file,
                            }))
                        }}
                        className="w-full border rounded px-3 py-2 mb-3"
                    />
                </div>
            </Modal>
        </div>
    )
}

export default UploadImageQuestion