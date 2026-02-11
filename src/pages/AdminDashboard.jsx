import Navbar from '../components/Navbar';
import EmployeeList from '../components/admin/EmployeeList';
import AttendanceRecords from '../components/admin/AttendanceRecords';
import LeaveManagement from '../components/admin/LeaveManagement';
import TaskManagement from '../components/admin/TaskManagement';

const AdminDashboard = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                    <p className="text-gray-600 mt-2">Manage employees, attendance, leave requests, and tasks</p>
                </div>

                <div className="space-y-6">
                    <EmployeeList />
                    <AttendanceRecords />
                    <LeaveManagement />
                    <TaskManagement />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
