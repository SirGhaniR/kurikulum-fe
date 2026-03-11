"use client"

import PrivateRoute from '@/components/PrivateRoute'
import AdminLayout from '../AdminLayout'
import { useAuthStore } from '@/Store/authStore';
import TeacherView from './TeacherView';

const Dashboard = () => {
    const { user } = useAuthStore();

    return (
        <PrivateRoute>
            <AdminLayout>
                <div className="min-h-screen bg-slate-50 p-4">
                    {
                        user?.role[0]?.name === "teacher" && <TeacherView user={user} />
                    }
                </div>
            </AdminLayout>
        </PrivateRoute>
    )
}

export default Dashboard