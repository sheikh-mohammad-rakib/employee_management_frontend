import { useState, useEffect } from 'react';
import { taskAPI } from '../../services/api';
import { toast } from 'react-toastify';

const MyTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        dueDate: '',
    });
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await taskAPI.getAll();
            setTasks(response.data.data.tasks);
        } catch (error) {
            console.error('Error fetching tasks:', error);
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
            toast.success('Task created successfully!');
            setFormData({ title: '', description: '', dueDate: '' });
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
            toast.error(error.response?.data?.message || 'Failed to update task');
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

    const filteredTasks = filter === 'all'
        ? tasks
        : tasks.filter(task => task.status === filter);

    return (
        <div className="card">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">My Tasks</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn btn-primary"
                >
                    {showForm ? 'Cancel' : '+ New Task'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg space-y-4">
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
                        {loading ? 'Creating...' : 'Create Task'}
                    </button>
                </form>
            )}

            <div className="mb-4 flex gap-2">
                <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                >
                    All
                </button>
                <button
                    onClick={() => setFilter('To Do')}
                    className={`px-4 py-2 rounded-lg ${filter === 'To Do' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                >
                    To Do
                </button>
                <button
                    onClick={() => setFilter('In Progress')}
                    className={`px-4 py-2 rounded-lg ${filter === 'In Progress' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                >
                    In Progress
                </button>
                <button
                    onClick={() => setFilter('Done')}
                    className={`px-4 py-2 rounded-lg ${filter === 'Done' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                >
                    Done
                </button>
            </div>

            <div className="space-y-3">
                {filteredTasks.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No tasks found</p>
                ) : (
                    filteredTasks.map((task) => (
                        <div key={task.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900">{task.title}</h3>
                                    {task.description && (
                                        <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                                    )}
                                    {task.due_date && (
                                        <p className="text-xs text-gray-500 mt-2">
                                            Due: {formatDate(task.due_date)}
                                        </p>
                                    )}
                                </div>
                                <div className="ml-4">
                                    <select
                                        value={task.status}
                                        onChange={(e) => handleStatusChange(task.id, e.target.value)}
                                        className="text-sm border border-gray-300 rounded-lg px-3 py-1"
                                    >
                                        <option value="To Do">To Do</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Done">Done</option>
                                    </select>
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

export default MyTasks;
