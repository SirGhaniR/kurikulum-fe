import { Edit, Plus, Trash } from "lucide-react"


export const SubjectSchedule = () => {
    return (
        <div className="p-2">
            <button className="flex justify-center items-center gap-1.5 rounded bg-green-400 p-3 mb-6">
                <Plus /> Tambah Jadwal Pelajaran
            </button>

            <table className="w-full">
                <thead className="bg-slate-200">
                    <tr>
                        <th className="p-2">Kelas</th>
                        <th>Hari</th>
                        <th>Jam</th>
                        <th>Mapel</th>
                        <th>Guru</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="border border-[#0000001f] text-center">
                        <td className="p-2">XII PPLG</td>
                        <td>Monday</td>
                        <td>06:00 - 07:00</td>
                        <td>Konsentrasi Keahlian</td>
                        <td>Cecep Solihin Yusup, S.Si</td>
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