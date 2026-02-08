'use client';

import { motion } from 'framer-motion';
import type { Task } from '../../types/tasks';

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
};

export default function TaskRow({ task, onToggle, onEdit, onDelete }: Props) {
  const isCompleted = task.status === 'COMPLETED';
  
  const createdDate = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
  
  const updatedDate = new Date(task.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="list-group-item list-group-item-action p-3 mb-3"
      style={{ borderRadius: '12px', border: '1px solid rgba(13, 110, 253, 0.1)' }}
    >
      <div className="row align-items-start">
        <div className="col">
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start gap-2">
            <div className="flex-grow-1">
              <h5 className={`mb-2 ${isCompleted ? 'text-decoration-line-through text-muted' : 'text-dark'}`}>
                {task.title}
              </h5>
              
              {task.description && (
                <p className="text-muted mb-2">{task.description}</p>
              )}
              
              <div className="d-flex flex-wrap gap-2 mb-2">
                <span className={`badge ${isCompleted ? 'bg-success' : 'bg-warning'} text-dark`}>
                  <i className={`bi ${isCompleted ? 'bi-check-circle' : 'bi-clock'} me-1`}></i>
                  {task.status}
                </span>
                <span className="badge bg-light text-dark">
                  <i className="bi bi-calendar-plus me-1"></i>
                  Created: {createdDate}
                </span>
                {task.updatedAt !== task.createdAt && (
                  <span className="badge bg-info text-dark">
                    <i className="bi bi-pencil-square me-1"></i>
                    Updated: {updatedDate}
                  </span>
                )}
              </div>
            </div>
            
            <div className="d-flex gap-2 flex-shrink-0">
              {!isCompleted ? (
                <button 
                  type="button" 
                  className="btn btn-sm btn-success d-flex align-items-center" 
                  onClick={() => onToggle(task.id)}
                  title="Mark as complete"
                >
                  <i className="bi bi-check-circle"></i>
                  <span className="d-none d-sm-inline ms-1">Complete</span>
                </button>
              ) : (
                <button 
                  type="button" 
                  className="btn btn-sm btn-warning d-flex align-items-center" 
                  onClick={() => onToggle(task.id)}
                  title="Mark as pending"
                >
                  <i className="bi bi-arrow-counterclockwise"></i>
                  <span className="d-none d-sm-inline ms-1">Reopen</span>
                </button>
              )}
              <button 
                type="button" 
                className="btn btn-sm btn-outline-primary d-flex align-items-center" 
                onClick={() => onEdit(task)}
                title="Edit task"
              >
                <i className="bi bi-pencil"></i>
                <span className="d-none d-sm-inline ms-1">Edit</span>
              </button>
              <button 
                type="button" 
                className="btn btn-sm btn-outline-danger d-flex align-items-center" 
                onClick={() => onDelete(task)}
                title="Delete task"
              >
                <i className="bi bi-trash"></i>
                <span className="d-none d-sm-inline ms-1">Delete</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
