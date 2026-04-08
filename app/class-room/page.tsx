'use client'

import PrivateRoute from "@/components/PrivateRoute"
import AdminLayout from "../AdminLayout"
import { ClassRoomTable } from "./ClassRoomTable"


const ClassRoom = () => {
    return (
        <PrivateRoute>
            <AdminLayout>
                <ClassRoomTable/>
            </AdminLayout>
        </PrivateRoute>
    )
}

export default ClassRoom