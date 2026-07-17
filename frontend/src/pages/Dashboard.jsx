import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ status: '', priority: '', search: '' });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const params = { page, limit: 6 };
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.search) params.search = filters.search;

      const { data } = await api.get('/tasks', { params });
      setTasks(data.tasks);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setErrorMsg('Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [page, filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setPage(1);
  }, [filters.status, filters.priority, filters.search]);

  const handleAddOrUpdate = async (formData) => {
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, formData);
        setEditingTask(null);
      } else {
        await api.post('/tasks', formData);
      }
      fetchTasks();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to save task');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      setErrorMsg('Failed to delete task');
    }
  };

  const handleToggleStatus = async (task) => {
    try {
      const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
      await api.put(`/tasks/${task._id}`, { status: newStatus });
      fetchTasks();
    } catch (err) {
      setErrorMsg('Failed to update task status');
    }
  };

  return (
    <div>
      <Navbar />
      <div className="dashboard">
        {errorMsg && <p className="error-text">{errorMsg}</p>}

        <TaskForm
          onSubmit={handleAddOrUpdate}
          editingTask={editingTask}
          onCancel={() => setEditingTask(null)}
        />

        <TaskList
          tasks={tasks}
          loading={loading}
          filters={filters}
          onFilterChange={setFilters}
          onEdit={setEditingTask}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
