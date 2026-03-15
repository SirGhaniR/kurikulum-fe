import { useState } from "react";
import { useScheduleForTeacherOnly } from "./-mutation";

const ScheduleTeacherView = () => {
    const { data, isLoading } = useScheduleForTeacherOnly();
    const [selectedClass, setSelectedClass] = useState("");

    const schedulesData = data?.data ?? {};

    const classes = Object.keys(schedulesData).map((item) => ({
        class_room: item,
    }));

    const renderSchedules =
        selectedClass !== ""
            ? { [selectedClass]: schedulesData[selectedClass] }
            : schedulesData;

    if (isLoading) {
        return <p className="text-center text-green-500">Loading...</p>;
    }

    return (
        <div className="bg-white rounded shadow overflow-auto">
            <div className="m-3">
                <select
                    className="border px-4 py-2 rounded-lg w-full"
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                >
                    <option value="">Semua Kelas</option>

                    {classes.map((item) => (
                        <option key={item.class_room} value={item.class_room}>
                            {item.class_room}
                        </option>
                    ))}
                </select>
            </div>

            <table className="w-full">
                <thead className="bg-slate-100">
                    <tr>
                        <th>Kelas</th>
                        <th>Hari</th>
                        <th>Jam</th>
                        <th>Mapel</th>
                        <th className="p-2">Guru</th>
                    </tr>
                </thead>

                <tbody>
                    {Object.entries(renderSchedules).map(([className, days]) =>
                        typeof days === "object" && days !== null
                            ? Object.entries(days).map(([dayName, schedules]) =>
                                Array.isArray(schedules)
                                    ? schedules.map((item, index) => (
                                        <tr
                                            key={`${className}-${dayName}-${index}`}
                                            className="hover:bg-gray-50"
                                        >
                                            <td className="border border-gray-300 p-2 text-center font-bold">
                                                {index === 0 ? className : ""}
                                            </td>

                                            <td className="border border-gray-300 p-2 text-center capitalize">
                                                {index === 0 ? dayName : ""}
                                            </td>

                                            <td className="border border-gray-300 p-2 text-center">
                                                {item.start_time} - {item.end_time}
                                            </td>

                                            <td className="border border-gray-300 p-2">
                                                {item.subject}
                                            </td>

                                            <td className="border border-gray-300 p-2">
                                                {item.teacher}
                                            </td>
                                        </tr>
                                    ))
                                    : null
                            )
                            : null
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ScheduleTeacherView;
