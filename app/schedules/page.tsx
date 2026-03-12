'use client'

import PrivateRoute from '@/components/PrivateRoute'
import AdminLayout from '../AdminLayout'
import { useAuthStore } from '@/Store/authStore';
import { ScheduleCurriculumViews } from './ScheduleCurriculumViews';
import ScheduleTeacherView from './ScheduleTeacherView';

const Schedules = () => {
    const { user } = useAuthStore();

    return (
        <PrivateRoute>
            <AdminLayout>
                {
                    !!user && !!user?.role &&
                    user?.role[0]?.name === "curricullum" &&
                    <ScheduleCurriculumViews />
                }
                {
                    !!user && !!user?.role &&
                    user?.role[0]?.name === "teacher" &&
                    <ScheduleTeacherView />
                }
            </AdminLayout>
        </PrivateRoute>
    )
}

export default Schedules