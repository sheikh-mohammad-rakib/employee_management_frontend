import { useState, useEffect } from 'react';
import { attendanceAPI } from '../../services/api';
import { toast } from 'react-toastify';

const CheckInOut = () => {
    const [todayStatus, setTodayStatus] = useState({
        hasCheckedIn: false,
        hasCheckedOut: false,
        attendance: null,
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchTodayStatus();
    }, []);

    const fetchTodayStatus = async () => {
        try {
            const response = await attendanceAPI.getTodayStatus();
            setTodayStatus(response.data.data);
        } catch (error) {
            console.error('Error fetching today status:', error);
        }
    };

    const handleCheckIn = async () => {
        setLoading(true);
        try {
            await attendanceAPI.checkIn();
            toast.success('Checked in successfully!');
            fetchTodayStatus();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to check in');
        }
        setLoading(false);
    };

    const handleCheckOut = async () => {
        setLoading(true);
        try {
            await attendanceAPI.checkOut();
            toast.success('Checked out successfully!');
            fetchTodayStatus();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to check out');
        }
        setLoading(false);
    };

    const formatTime = (timestamp) => {
        return new Date(timestamp).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className="card">
            <h2 className="text-2xl font-bold mb-6">Attendance</h2>

            <div className="space-y-4">
                {todayStatus.attendance && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-gray-600">Check-in Time</p>
                                <p className="text-lg font-semibold text-green-600">
                                    {formatTime(todayStatus.attendance.check_in)}
                                </p>
                            </div>
                            {todayStatus.attendance.check_out && (
                                <div>
                                    <p className="text-sm text-gray-600">Check-out Time</p>
                                    <p className="text-lg font-semibold text-red-600">
                                        {formatTime(todayStatus.attendance.check_out)}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                <div className="flex gap-4">
                    <button
                        onClick={handleCheckIn}
                        disabled={loading || todayStatus.hasCheckedIn}
                        className="btn btn-success flex-1"
                    >
                        {todayStatus.hasCheckedIn ? '✓ Checked In' : 'Check In'}
                    </button>

                    <button
                        onClick={handleCheckOut}
                        disabled={loading || !todayStatus.hasCheckedIn || todayStatus.hasCheckedOut}
                        className="btn btn-danger flex-1"
                    >
                        {todayStatus.hasCheckedOut ? '✓ Checked Out' : 'Check Out'}
                    </button>
                </div>

                {!todayStatus.hasCheckedIn && (
                    <p className="text-sm text-gray-600 text-center">
                        Click "Check In" to start your workday
                    </p>
                )}
            </div>
        </div>
    );
};

export default CheckInOut;
