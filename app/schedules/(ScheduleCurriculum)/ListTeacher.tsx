import { Edit, Plus, Trash } from "lucide-react"


export const ListTeacher = () => {
    return (
        <div className="p-2">
            <button className="flex justify-center items-center gap-1.5 rounded bg-green-400 p-3 mb-6">
                <Plus /> Tambah Data Guru
            </button>

            <table className="w-full">
                <thead className="bg-slate-200">
                    <tr>
                        <th className="p-2">Nama Guru</th>
                        <th>Email</th>
                        <th>Username</th>
                        <th>Alamat</th>
                        <th>No HP</th>
                        <th>Kontak Darurat</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="border-b border-[#0000001f] text-center">
                        <td className="p-2">Rifandi Yusuf</td>
                        <td>Example@gmail.com</td>
                        <td>ucup</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td className="space-x-2">
                            <button className="px-2 py-1 bg-blue-500 text-white rounded"><Edit /></button>
                            <button className="px-2 py-1 bg-red-500 text-white rounded"><Trash /></button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}