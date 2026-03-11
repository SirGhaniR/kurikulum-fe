"use client"

import axios from "axios";
import { useFetchAttendanceTeacher } from "./-mutation";
import { dayHelper } from "@/utils";

const TeacherDailyAbsence = () => {
    const { data, isPending, error, refetch } = useFetchAttendanceTeacher();
    const errorMessage =
        axios.isAxiosError(error)
            ? error.response?.data?.message
            : null;

    if (isPending) {
        return <span>Loading...</span>;
    }

    if (errorMessage) {
        return <div className="bg-white rounded-xl shadow p-4 space-y-4 text-center">
            <span className='text-red-500'>{errorMessage}</span>
        </div>;
    }

    return (
        <div className="bg-white rounded-xl shadow p-4 space-y-4">
            <h2 className="font-bold text-lg">Absensi Siswa</h2>

            {
                !!data && <h2 className='font-bold text-center'>
                    Hari: {dayHelper[data?.data?.day]} <br />
                    Kelas: {data?.data?.class?.name} <br />
                    Mata Pelajaran: {data?.data?.subject?.name} ({data?.data?.subject?.code})<br />
                    Jam Mulai: {data?.data?.start_time} <br />
                    Jam Akhir: {data?.data?.end_time}<br />
                    Tahun Ajaran: {data?.data?.school_year}
                </h2>
            }
        </div>
    )
}

export default TeacherDailyAbsence