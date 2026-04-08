import { Edit, Plus, Trash } from "lucide-react"


export const ClassRoomTable = () => {
    return (
        <div className="p-2">
            <div className="flex justify-between items-center">
                <h2 className="font-bold">Data Kelas</h2>
                <button className="flex justify-center items-center gap-1.5 rounded bg-green-400 p-3 mb-6">
                    <Plus /> Tambah Data Mapel
                </button>
            </div>

            <div>
                <input
                    type="text"
                    className="border-2 rounded border-[#0000001f] outline-0 ring-0 w-full p-2 mb-3"
                    placeholder="Search Kelas...."
                />
            </div>

            <table className="w-full">
                <thead className="bg-slate-200">
                    <tr>
                        <th className="p-2">No</th>
                        <th>Kelas</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="border-b border-[#0000001f] text-center">
                        <td className="p-2">1</td>
                        <td>XII PPLG</td>
                        <td className="space-x-2 flex justify-center">
                            <button className="flex gap-2 px-2 py-1 bg-blue-500 text-white rounded"><Edit />Edit</button>
                            <button className="flex gap-2 px-2 py-1 bg-red-500 text-white rounded"><Trash />Hapus</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}