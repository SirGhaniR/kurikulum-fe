import { useScheduleForTeacherOnly } from './-mutation';

const ScheduleTeacherView = () => {
    const { data, isLoading } = useScheduleForTeacherOnly();


    return isLoading ? <p className='text-center text-green-500'>Loading...</p> : (
        <div className="bg-white rounded shadow overflow-auto">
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
                    {
                        data && typeof data?.data === 'object' && Object.entries(data?.data as Record<string, unknown>)?.map(([className, days]) => (
                            typeof days === 'object' && days !== null && Object?.entries(days as Record<string, unknown>)?.map(([dayName, schedules]) => (
                                Array.isArray(schedules) && schedules?.map((item, index) => <tr key={`${className}-${dayName}-${index}`} className="hover:bg-gray-50">
                                    <td
                                        className="border border-gray-300 p-2 text-center font-bold">
                                        {index === 0 ? className : ""}
                                    </td>
                                    <td className="border border-gray-300 p-2 text-center capitalize">
                                        {index === 0 ? dayName : ""}
                                    </td>
                                    <td className="border border-gray-300 p-2 text-center">
                                        {item?.start_time} - {item?.end_time}
                                    </td>
                                    <td className="border border-gray-300 p-2">
                                        {item?.subject}
                                    </td>
                                    <td className="border border-gray-300 p-2">
                                        {item?.teacher}
                                    </td>
                                </tr>)

                            ))
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default ScheduleTeacherView