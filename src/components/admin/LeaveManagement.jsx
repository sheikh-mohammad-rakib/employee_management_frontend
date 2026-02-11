import { useState, useEffect } from 'react';
import { leaveAPI } from '../../services/api';
import { toast } from 'react-toastify';

const LeaveManagement = () => {
    const [leaveRequests, setLeaveRequests] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchLeaveRequests();
    }, []);

    const fetchLeaveRequests = async () => {
        setLoading(true);
        try {
            const response = await leaveAPI.getAllRequests();
            setLeaveRequests(response.data.data.leaveRequests);
        } catch (error) {
            toast.error('Failed to fetch leave requests');
        }
        setLoading(false);
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await leaveAPI.updateStatus(id, status);
            toast.success(`Leave request ${status.toLowerCase()}!`);
            fetchLeaveRequests();
        } catch (error) {
            toast.error('Failed to update leave request');
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const getStatusBadge = (status) => {
        const badges = {
            Pending: 'badge-pending',
            Approved: 'badge-approved',
            Declined: 'badge-declined',
        };
        return `badge ${badges[status]}`;
    };

    const filteredRequests = filter === 'all'
        ? leaveRequests
        : leaveRequests.filter(req => req.status === filter);

    return (
        <div className="card">
            <h2 className="text-2xl font-bold mb-6">Leave Request Management</h2>

            <div className="mb-4 flex gap-2">
                <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                >
                    All
                </button>
                <button
                    onClick={() => setFilter('Pending')}
                    className={`px-4 py-2 rounded-lg ${filter === 'Pending' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                >
                    Pending
                </button>
                <button
                    onClick={() => setFilter('Approved')}
                    className={`px-4 py-2 rounded-lg ${filter === 'Approved' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                >
                    Approved
                </button>
                <button
                    onClick={() => setFilter('Declined')}
                    className={`px-4 py-2 rounded-lg ${filter === 'Declined' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                >
                    Declined
                </button>
            </div>

            {loading ? (
                <p className="text-center py-8">Loading...</p>
            ) : (
                <div className="space-y-3">
                    {filteredRequests.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">No leave requests found</p>
                    ) : (
                        filteredRequests.map((request) => (
                            <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <p className="font-semibold text-gray-900">{request.name}</p>
                                        <p className="text-sm text-gray-600">{request.email}</p>
                                    </div>
                                    <span className={getStatusBadge(request.status)}>
                                        {request.status}
                                    </span>
                                </div>

                                <div className="mb-3">
                                    <p className="text-sm font-medium text-gray-900">
                                        {formatDate(request.start_date)} - {formatDate(request.end_date)}
                                    </p>
                                    <p className="text-sm text-gray-600 mt-1">{request.reason}</p>
                                </div>

                                {request.status === 'Pending' && (
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleStatusUpdate(request.id, 'Approved')}
                                            className="btn btn-success text-sm"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => handleStatusUpdate(request.id, 'Declined')}
                                            className="btn btn-danger text-sm"
                                        >
                                            Decline
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default LeaveManagement;
