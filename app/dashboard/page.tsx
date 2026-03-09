import PrivateRoute from '@/components/PrivateRoute'
import AdminLayout from '../AdminLayout'

const Dashboard = () => {
    return (
        <PrivateRoute>
            <AdminLayout>
                <div className="min-h-screen bg-slate-50 p-4">
                    Dashboard
                </div>
            </AdminLayout>
        </PrivateRoute>
    )
}

export default Dashboard