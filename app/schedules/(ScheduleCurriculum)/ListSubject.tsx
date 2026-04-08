import { Edit, Plus, Trash } from "lucide-react"


export const ListSubject = () => {
    return (
        <div className="p-2">
            <button className="flex justify-center items-center gap-1.5 rounded bg-green-400 p-3 mb-6">
                <Plus/> Tambah Data Mapel
            </button>

            <table className="w-full">
                <thead className="bg-slate-200">
                    <tr>
                        <th className="p-2">Nama Mapel</th>
                        <th>Kode Mapel</th>
                        <th>Deskripsi</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="border-b border-[#0000001f] text-center">
                        <td className="p-2">Konsentrasi Keahlian</td>
                        <td>KK</td>
                        <td>Mata pelajaran produktif</td>
                        <td className="space-x-2">
                            <button className="px-2 py-1 bg-blue-500 text-white rounded"><Edit/></button>
                            <button className="px-2 py-1 bg-red-500 text-white rounded"><Trash/></button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}