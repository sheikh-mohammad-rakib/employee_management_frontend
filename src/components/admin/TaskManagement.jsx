import { useState, useEffect } from 'react';
import { taskAPI, userAPI } from '../../services/api';
import { toast } from 'react-toastify';

const TaskManagement = () => {
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        dueDate: '',
        assignedTo: '',
    });

    useEffect(() => {
        fetchTasks();
        fetchUsers();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await taskAPI.getAll();
            setTasks(response.data.data.tasks);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await userAPI.getAllUsers();
            setUsers(response.data.data.users);
        } catch (error) {
            console.error('Error fetching users:', error);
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
            await taskAPI.create(formData);
            toast.success('Task assigned successfully!');
            setFormData({ title: '', description: '', dueDate: '', assignedTo: '' });
            setShowForm(false);
            fetchTasks();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create task');
        }

        setLoading(false);
    };

    const handleStatusChange = async (taskId, newStatus) => {
        try {
            await taskAPI.updateStatus(taskId, newStatus);
            toast.success('Task status updated!');
            fetchTasks();
        } catch (error) {
            toast.error('Failed to update task');
        }
    };

    const handleDelete = async (taskId) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;

        try {
            await taskAPI.delete(taskId);
            toast.success('Task deleted successfully!');
            fetchTasks();
        } catch (error) {
            toast.error('Failed to delete task');
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            'To Do': 'badge-todo',
            'In Progress': 'badge-inprogress',
            'Done': 'badge-done',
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
                <h2 className="text-2xl font-bold">Task Management</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn btn-primary"
                >
                    {showForm ? 'Cancel' : '+ Assign Task'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Assign To
                        </label>
                        <select
                            name="assignedTo"
                            value={formData.assignedTo}
                            onChange={handleChange}
                            required
                            className="input"
                        >
                            <option value="">Select employee...</option>
                            {users.map((user) => (
                                <option key={user.id} value={user.id}>
                                    {user.name} ({user.email})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Task Title
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            className="input"
                            placeholder="Enter task title..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            className="input"
                            placeholder="Enter task description..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Due Date
                        </label>
                        <input
                            type="date"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            className="input"
                        />
                    </div>

                    <button type="submit" disabled={loading} className="btn btn-primary">
                        {loading ? 'Assigning...' : 'Assign Task'}
                    </button>
                </form>
            )}

            <div className="space-y-3">
                {tasks.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No tasks found</p>
                ) : (
                    tasks.map((task) => (
                        <div key={task.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900">{task.title}</h3>
                                    {task.description && (
                                        <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                                    )}
                                    <div className="mt-2 text-sm text-gray-500">
                                        <p>Assigned to: <span className="font-medium">{task.assigned_to_name}</span></p>
                                        <p>Created by: <span className="font-medium">{task.created_by_name}</span></p>
                                        {task.due_date && <p>Due: {formatDate(task.due_date)}</p>}
                                    </div>
                                </div>
                                <div className="ml-4 flex flex-col gap-2">
                                    <select
                                        value={task.status}
                                        onChange={(e) => handleStatusChange(task.id, e.target.value)}
                                        className="text-sm border border-gray-300 rounded-lg px-3 py-1"
                                    >
                                        <option value="To Do">To Do</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Done">Done</option>
                                    </select>
                                    <button
                                        onClick={() => handleDelete(task.id)}
                                        className="btn btn-danger text-sm"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                            <span className={getStatusBadge(task.status)}>
                                {task.status}
                            </span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TaskManagement;
