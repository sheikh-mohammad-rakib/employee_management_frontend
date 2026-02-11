import Navbar from '../components/Navbar';
import CheckInOut from '../components/employee/CheckInOut';
import LeaveRequests from '../components/employee/LeaveRequests';
import MyTasks from '../components/employee/MyTasks';

const EmployeeDashboard = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Employee Dashboard</h1>
                    <p className="text-gray-600 mt-2">Manage your attendance, leave requests, and tasks</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                        <CheckInOut />
                    </div>

                    <div>
                        <LeaveRequests />
                    </div>

                    <div className="lg:col-span-2">
                        <MyTasks />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeDashboard;
