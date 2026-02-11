import { useState, useEffect } from 'react';
import { leaveAPI } from '../../services/api';
import { toast } from 'react-toastify';

const LeaveRequests = () => {
    const [leaveRequests, setLeaveRequests] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        startDate: '',
        endDate: '',
        reason: '',
    });

    useEffect(() => {
        fetchLeaveRequests();
    }, []);

    const fetchLeaveRequests = async () => {
        try {
            const response = await leaveAPI.getMyRequests();
            setLeaveRequests(response.data.data.leaveRequests);
        } catch (error) {
            console.error('Error fetching leave requests:', error);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await leaveAPI.create(formData);
            toast.success('Leave request submitted successfully!');
            setFormData({ startDate: '', endDate: '', reason: '' });
            setShowForm(false);
            fetchLeaveRequests();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to submit leave request');
        }

        setLoading(false);
    };

    const getStatusBadge = (status) => {
        const badges = {
            Pending: 'badge-pending',
            Approved: 'badge-approved',
            Declined: 'badge-declined',
        };
        return `badge ${badges[status]}`;
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <div className="card">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Leave Requests</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn btn-primary"
                >
                    {showForm ? 'Cancel' : '+ New Request'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Start Date
                            </label>
                            <input
                                type="date"
                                name="startDate"
                                value={formData.startDate}
                                onChange={handleChange}
                                required
                                className="input"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                End Date
                            </label>
                            <input
                                type="date"
                                name="endDate"
                                value={formData.endDate}
                                onChange={handleChange}
                                required
                                className="input"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Reason
                        </label>
                        <textarea
                            name="reason"
                            value={formData.reason}
                            onChange={handleChange}
                            required
                            rows={3}
                            className="input"
                            placeholder="Enter reason for leave..."
                        />
                    </div>

                    <button type="submit" disabled={loading} className="btn btn-primary">
                        {loading ? 'Submitting...' : 'Submit Request'}
                    </button>
                </form>
            )}

            <div className="space-y-3">
                {leaveRequests.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No leave requests yet</p>
                ) : (
                    leaveRequests.map((request) => (
                        <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <p className="font-medium text-gray-900">
                                        {formatDate(request.start_date)} - {formatDate(request.end_date)}
                                    </p>
                                    <p className="text-sm text-gray-600 mt-1">{request.reason}</p>
                                </div>
                                <span className={getStatusBadge(request.status)}>
                                    {request.status}
                                </span>
                            </div>
                            <p className="text-xs text-gray-500">
                                Submitted on {formatDate(request.created_at)}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default LeaveRequests;
