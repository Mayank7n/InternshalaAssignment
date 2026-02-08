'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'react-toastify';
import type { Task, TaskStatus } from '../../types/tasks';
import { createTask, deleteTask, listTasks, toggleTask, updateTask } from '../../lib/tasks';
import TaskFormModal from './TaskFormModal';
import TaskRow from './TaskRow';

type Filter = 'ALL' | TaskStatus;

export default function TasksPanel() {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(8);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('ALL');

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editing, setEditing] = useState<Task | null>(null);

  const statusParam = useMemo(() => (filter === 'ALL' ? undefined : filter), [filter]);

  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'COMPLETED').length;
    const pending = tasks.filter(t => t.status === 'PENDING').length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    return { total, completed, pending, completionRate };
  }, [tasks]);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await listTasks({ page, limit, search: search.trim() || undefined, status: statusParam });
      setTasks(res.tasks);
      setTotalPages(res.pagination.totalPages || 1);
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, limit, statusParam]);

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchTasks();
  };

  const openCreate = () => {
    setModalMode('create');
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (t: Task) => {
    setModalMode('edit');
    setEditing(t);
    setModalOpen(true);
  };

  const submitModal = async (payload: { title: string; description?: string }) => {
    if (!payload.title) {
      toast.error('Title is required');
      return;
    }

    try {
      if (modalMode === 'create') {
        await createTask(payload);
        toast.success('Task created successfully');
      } else if (editing) {
        await updateTask(editing.id, payload);
        toast.success('Task updated successfully');
      }
      setPage(1);
      await fetchTasks();
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Action failed');
    }
  };

  const onToggle = async (id: string) => {
    try {
      await toggleTask(id);
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: t.status === 'PENDING' ? 'COMPLETED' : 'PENDING' } : t)));
      toast.success('Task status updated');
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Failed to update task');
    }
  };

  const onDelete = async (t: Task) => {
    if (!confirm(`Are you sure you want to delete this task: "${t.title}"?`)) return;
    try {
      await deleteTask(t.id);
      toast.success('Task deleted successfully');
      await fetchTasks();
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Failed to delete task');
    }
  };

  return (
    <div className="row g-4">
      <div className="col-12">
        <div className="row g-3 mb-4">
          <div className="col-md-3 col-6">
            <div className="card border-0 text-white position-relative overflow-hidden" style={{ 
              backgroundColor: '#4a4a4a',
              animation: 'slideInScale 0.8s ease-out',
              animationDelay: '0.1s'
            }}>
              <div className="card-body text-center">
                <i className="bi bi-list-task fs-2 mb-2" style={{ animation: 'rotate 4s linear infinite' }}></i>
                <h4 className="fw-bold mb-1">{taskStats.total}</h4>
                <p className="mb-0 small">Total Tasks</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="card border-0 text-white position-relative overflow-hidden" style={{ 
              backgroundColor: '#4a4a4a',
              animation: 'slideInScale 0.8s ease-out',
              animationDelay: '0.2s'
            }}>
              <div className="card-body text-center">
                <i className="bi bi-check-circle fs-2 mb-2" style={{ animation: 'bounce 2s ease-in-out infinite' }}></i>
                <h4 className="fw-bold mb-1">{taskStats.completed}</h4>
                <p className="mb-0 small">Completed</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="card border-0 text-white position-relative overflow-hidden" style={{ 
              backgroundColor: '#4a4a4a',
              animation: 'slideInScale 0.8s ease-out',
              animationDelay: '0.3s'
            }}>
              <div className="card-body text-center">
                <i className="bi bi-clock fs-2 mb-2" style={{ animation: 'swing 3s ease-in-out infinite' }}></i>
                <h4 className="fw-bold mb-1">{taskStats.pending}</h4>
                <p className="mb-0 small">Pending</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="card border-0 text-white position-relative overflow-hidden" style={{ 
              backgroundColor: '#4a4a4a',
              animation: 'slideInScale 0.8s ease-out',
              animationDelay: '0.4s'
            }}>
              <div className="card-body text-center">
                <i className="bi bi-graph-up fs-2 mb-2" style={{ animation: 'pulse 2s ease-in-out infinite' }}></i>
                <h4 className="fw-bold mb-1">{taskStats.completionRate}%</h4>
                <p className="mb-0 small">Completion Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-12">
        <div className="card border-0 shadow position-relative overflow-hidden" style={{ 
          backgroundColor: '#ffffff',
          animation: 'fadeInUp 1s ease-out',
          animationDelay: '0.5s'
        }}>
          <div className="card-body p-4">
            <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3 mb-4">
              <div>
                <h3 className="h4 fw-bold mb-1" style={{ animation: 'glow 3s ease-in-out infinite' }}>
                  <i className="bi bi-list-check me-2"></i>
                  Your Tasks
                </h3>
                <p className="text-muted mb-0">Search, filter and manage your work efficiently</p>
              </div>

              <div className="d-flex flex-column flex-sm-row gap-2">
                <button 
                  type="button" 
                  className={`btn btn-lg px-4 ${filter === 'COMPLETED' ? 'btn-success' : 'btn-outline-success'}`} 
                  onClick={() => {
                    setFilter('COMPLETED');
                    setPage(1);
                  }}
                >
                  <i className="bi bi-check-circle me-2"></i>
                  Completed
                </button>
                <button 
                  type="button" 
                  className="btn btn-lg px-4" 
                  onClick={openCreate}
                  style={{ 
                    backgroundColor: '#111827', 
                    color: '#ffffff', 
                    border: 'none',
                    borderRadius: '8px',
                    animation: 'pulse 2s ease-in-out infinite'
                  }}
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Add Task
                </button>
              </div>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-lg-7">
                <form onSubmit={onSearchSubmit} className="d-flex gap-2">
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-search"></i>
                    </span>
                    <input
                      className="form-control"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search by title..."
                    />
                  </div>
                  <button className="btn btn-outline-secondary" type="submit">
                    Search
                  </button>
                </form>
              </div>

              <div className="col-12 col-lg-5">
                <select
                  className="form-select form-select-lg"
                  value={filter}
                  onChange={(e) => {
                    setFilter(e.target.value as Filter);
                    setPage(1);
                  }}
                >
                  <option value="ALL">All Tasks</option>
                  <option value="PENDING">Pending Tasks</option>
                  <option value="COMPLETED">Completed Tasks</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border" role="status" style={{ animation: 'spin 1s linear infinite' }}>
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2 text-muted">Loading your tasks...</p>
              </div>
            ) : tasks.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-inbox fs-1 text-muted mb-3" style={{ animation: 'float 3s ease-in-out infinite' }}></i>
                <h5 className="text-muted">No tasks found</h5>
                <p className="text-muted">
                  {search || filter !== 'ALL' 
                    ? 'Try adjusting your search or filter criteria' 
                    : 'Create your first task to get started!'}
                </p>
                {(!search && filter === 'ALL') && (
                  <button className="btn btn-primary mt-2" onClick={openCreate}>
                    <i className="bi bi-plus-circle me-2"></i>
                    Create Your First Task
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className="mb-3">
                  <p className="text-muted small mb-0">
                    Showing {tasks.length} task{tasks.length !== 1 ? 's' : ''}
                    {filter !== 'ALL' && ` (${filter.toLowerCase()})`}
                    {search && ` matching "${search}"`}
                  </p>
                </div>
                
                <div>
                  <AnimatePresence>
                    {tasks.map((t, index) => (
                      <TaskRow key={t.id} task={t} onToggle={onToggle} onEdit={openEdit} onDelete={onDelete} />
                    ))}
                  </AnimatePresence>
                </div>

                <div className="d-flex align-items-center justify-content-between mt-4">
                  <button 
                    className="btn btn-outline-secondary" 
                    disabled={page <= 1 || loading} 
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    <i className="bi bi-chevron-left me-1"></i>
                    Previous
                  </button>

                  <motion.div 
                    key={`${page}-${totalPages}`} 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="text-muted"
                  >
                    <span className="fw-semibold">Page {page}</span> of {totalPages}
                  </motion.div>

                  <button
                    className="btn btn-outline-secondary"
                    disabled={page >= totalPages || loading}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next
                    <i className="bi bi-chevron-right ms-1"></i>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <TaskFormModal
        show={modalOpen}
        mode={modalMode}
        initialTask={editing}
        onClose={() => setModalOpen(false)}
        onSubmit={submitModal}
      />

      <style jsx>{`
        @keyframes slideInScale {
          from {
            opacity: 0;
            transform: scale(0.8) translateY(30px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes swing {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(15deg);
          }
          75% {
            transform: rotate(-15deg);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        @keyframes glow {
          0%, 100% {
            text-shadow: 0 0 5px rgba(255, 255, 255, 0.5);
          }
          50% {
            text-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
