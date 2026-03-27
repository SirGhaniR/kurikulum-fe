"use client"

import PrivateRoute from '@/components/PrivateRoute'
import AdminLayout from '../AdminLayout'
import { useAuthStore } from '@/Store/authStore';
import TeacherView from './TeacherView';
import StudentView from './StudentView';
import { Loader } from 'lucide-react';
import CurriculumView from './CurriculumView';

const Dashboard = () => {
    const { user } = useAuthStore();

    if (!user) {
        return <Loader className="animate-spin" />;
    }

    return user?.role[0]?.name === "teacher" || user?.role[0]?.name === "curricullum" ? (
        <PrivateRoute>
            <AdminLayout>
                <div className="min-h-screen bg-slate-50 p-4">
                    {
                        user?.role[0]?.name === "teacher" && <TeacherView user={user} />
                    }
                    {
                        user?.role[0]?.name === "curricullum" && <CurriculumView user={user} />
                    }
                </div>
            </AdminLayout>
        </PrivateRoute>
    ) : (
        <div className="space-y-4">
            <StudentView user={user} />
        </div>
    )
}

export default Dashboard