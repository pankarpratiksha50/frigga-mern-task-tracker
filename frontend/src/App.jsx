import { useCallback, useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { createTask, deleteTask, getTasks, updateTask } from './services/api';
import './App.css';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.search.trim()) params.search = filters.search.trim();
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;

      const res = await getTasks(params);
      setTasks(res.data?.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load tasks from server.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleSave = async (payload, id) => {
    setSubmitting(true);
    setError('');
    try {
      if (id) {
        await updateTask(id, payload);
        setEditingTask(null);
        showToast('Task updated.');
      } else {
        await createTask(payload);
        showToast('Task created.');
      }
      await loadTasks();
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save task.');
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    setError('');
    try {
      await updateTask(id, { status });
      showToast('Status updated.');
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await deleteTask(id);
      if (editingTask?._id === id) setEditingTask(null);
      showToast('Task deleted.');
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task.');
    }
  };

  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>DevTask</h1>
          <p>MERN Task &amp; Issue Tracker</p>
        </div>
        {toast && <div className="toast">{toast}</div>}
      </header>

      {error && <div className="banner-error">{error}</div>}

      <section className="card filters">
        <input
          type="search"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
        />
        <select
          value={filters.status}
          onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
        >
          <option value="">All Statuses</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <select
          value={filters.priority}
          onChange={(e) => setFilters((prev) => ({ ...prev, priority: e.target.value }))}
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </section>

      <TaskForm
        onSubmit={handleSave}
        editingTask={editingTask}
        onCancel={() => setEditingTask(null)}
        submitting={submitting}
      />

      {loading ? (
        <div className="card empty">Loading tasks...</div>
      ) : (
        <TaskList
          tasks={tasks}
          onEdit={setEditingTask}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      )}
    </main>
  );
}