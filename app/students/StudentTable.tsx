import { StudentItem, StudentTableProps } from "@/types";
import { useCallback, useMemo, useState } from "react";


const StudentTable: React.FC<StudentTableProps> = ({
    list,
    onEdit,
    onDelete,
}) => {
    const [keyword, setKeyword] = useState("");

    console.log(`LIST FILTERED: ${list}`)

    const filteredList = useMemo(() => {
        return list?.filter((item) =>
            item?.name?.toLowerCase().includes(keyword.toLowerCase()) ||
            item?.student?.nis?.includes(keyword) ||
            item?.student?.nisn?.includes(keyword) ||
            item?.student?.class_room?.name?.toLowerCase()?.includes(keyword.toLowerCase())
        );
    }, [list, keyword]);

    const handleEdit = useCallback(
        (item: StudentItem) => {
            onEdit(item);
        },
        [onEdit]
    );

    const handleDelete = useCallback(
        (id: number) => {
            if (confirm("Yakin ingin menghapus data ini?")) {
                onDelete(id);
            }
        },
        [onDelete]
    );

    return (
        <div className="space-y-4 p-4">
            <input
                type="text"
                placeholder="Cari NIS, NISN, Nama, atau Kelas..."
                className="w-full border rounded p-2 mb-4"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
            />

            <table className="w-full">
                <thead className="bg-slate-100">
                    <tr>
                        <th>No.</th>
                        <th>NIS</th>
                        <th>NISN</th>
                        <th className="p-2">Nama Siswa</th>
                        <th>Kelas</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredList?.length === 0 && (
                        <tr>
                            <td colSpan={6} className="text-center p-4">
                                Data tidak ditemukan
                            </td>
                        </tr>
                    )}

                    {filteredList?.sort((a, b) => {
                        return a.name.localeCompare(b.name);
                    })?.map((item, index) => (
                        <tr key={item.id} className="border-b text-center">
                            <td className="text-center">{index + 1}</td>
                            <td>{item?.student?.nis}</td>
                            <td>{item?.student?.nisn}</td>
                            <td className="p-2">{item.name}</td>
                            <td>{item?.student?.class_room?.name}</td>
                            <td className="space-x-2">
                                <button
                                    onClick={() => handleEdit(item)}
                                    className="px-2 py-1 bg-blue-500 text-white rounded"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="px-2 py-1 bg-red-500 text-white rounded"
                                >
                                    Hapus
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};


export {
    StudentTable
}
