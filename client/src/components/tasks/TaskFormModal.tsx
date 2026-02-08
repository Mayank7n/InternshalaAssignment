'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Task } from '../../types/tasks';

type Props = {
  show: boolean;
  mode: 'create' | 'edit';
  initialTask?: Task | null;
  onClose: () => void;
  onSubmit: (payload: { title: string; description?: string }) => Promise<void>;
};

export default function TaskFormModal({ show, mode, initialTask, onClose, onSubmit }: Props) {
  const initial = useMemo(() => {
    if (mode === 'edit' && initialTask) {
      return {
        title: initialTask.title,
        description: initialTask.description || '',
      };
    }
    return { title: '', description: '' };
  }, [mode, initialTask]);

  const [title, setTitle] = useState(initial.title);
  const [description, setDescription] = useState(initial.description);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setTitle(initial.title);
    setDescription(initial.description);
  }, [initial.title, initial.description]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSubmit({ title: title.trim(), description: description.trim() });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{ 
            background: 'rgba(0, 0, 0, 0.5)', 
            zIndex: 1055
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="position-fixed top-50 start-50 translate-middle"
            style={{ 
              width: '50vw',
              maxWidth: '600px',
              zIndex: 1060
            }}
          >
            <div className="modal-content border-0 shadow position-relative overflow-hidden" style={{ 
              backgroundColor: '#ffffff',
              width: '100%',
              borderRadius: '8px',
              overflow: 'hidden',
              padding: '30px',
              animation: 'modalGlow 3s ease-in-out infinite'
            }}>
              <div className="modal-header border-0 pb-3">
                <div className="w-100">
                  <div className="d-flex justify-content-between align-items-start">
                    <div className="flex-grow-1">
                      <h5 className="modal-title fw-bold mb-2" style={{ 
                        color: '#111827', 
                        fontSize: '1.25rem',
                        animation: 'titleGlow 2s ease-in-out infinite'
                      }}>
                        {mode === 'create' ? 'Create New Task' : 'Edit Task'}
                      </h5>
                      {mode === 'create' && (
                        <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>
                          Add a new task to your list. Fill in the details below.
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      className="btn-close"
                      aria-label="Close"
                      onClick={onClose}
                      style={{ 
                        fontSize: '0.875rem',
                        animation: 'closeRotate 4s linear infinite'
                      }}
                    ></button>
                  </div>
                </div>
              </div>

              <form onSubmit={submit}>
                <div className="modal-body pt-0">
                  <div className="mb-4">
                    <label className="form-label fw-semibold" style={{ 
                      color: '#111827', 
                      fontSize: '0.875rem',
                      animation: 'labelFloat 3s ease-in-out infinite'
                    }}>
                      Title <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input 
                      className="form-control" 
                      value={title} 
                      onChange={(e) => setTitle(e.target.value)} 
                      required 
                      style={{ 
                        borderRadius: '6px', 
                        border: '1px solid #d1d5db',
                        fontSize: '0.875rem',
                        padding: '0.75rem',
                        textAlign: 'left',
                        animation: 'inputPulse 4s ease-in-out infinite'
                      }}
                      placeholder="Enter task title"
                    />
                  </div>

                  <div className="mb-0">
                    <label className="form-label fw-semibold" style={{ 
                      color: '#111827', 
                      fontSize: '0.875rem',
                      animation: 'labelFloat 3s ease-in-out infinite',
                      animationDelay: '0.5s'
                    }}>
                      Description
                    </label>
                    <textarea 
                      className="form-control" 
                      rows={4} 
                      value={description} 
                      onChange={(e) => setDescription(e.target.value)}
                      style={{ 
                        borderRadius: '6px', 
                        border: '1px solid #d1d5db',
                        fontSize: '0.875rem',
                        padding: '0.75rem',
                        resize: 'none',
                        textAlign: 'left',
                        animation: 'inputPulse 4s ease-in-out infinite',
                        animationDelay: '0.5s'
                      }}
                      placeholder="Enter task description (optional)"
                    />
                  </div>
                </div>

                <div className="modal-footer border-0 pt-4 justify-content-center">
                  <div className="d-flex gap-3">
                    <button 
                      type="button" 
                      className="btn" 
                      onClick={onClose} 
                      disabled={saving}
                      style={{ 
                        backgroundColor: '#ffffff', 
                        color: '#6b7280', 
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        padding: '0.625rem 1.25rem',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        animation: 'cancelFloat 3s ease-in-out infinite'
                      }}
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="btn" 
                      disabled={saving}
                      style={{ 
                        backgroundColor: '#6b7280', 
                        color: '#ffffff', 
                        border: 'none',
                        borderRadius: '6px',
                        padding: '0.625rem 1.25rem',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        animation: 'createPulse 2s ease-in-out infinite'
                      }}
                    >
                      {saving ? 'Saving…' : mode === 'create' ? 'Create' : 'Update'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  // CSS Animations
  const modalStyles = (
    <style jsx>{`
      @keyframes starsMove {
        from {
          transform: translateY(0) translateX(0);
        }
        to {
          transform: translateY(-50px) translateX(-50px);
        }
      }
      
      @keyframes fall {
        to {
          transform: translateY(100vh) rotate(360deg);
        }
      }

      @keyframes modalGlow {
        0%, 100% {
          box-shadow: 0 8px 32px rgba(255, 255, 255, 0.1);
        }
        50% {
          box-shadow: 0 8px 32px rgba(255, 255, 255, 0.3);
        }
      }

      @keyframes titleGlow {
        0%, 100% {
          text-shadow: 0 0 5px rgba(99, 102, 241, 0.3);
        }
        50% {
          text-shadow: 0 0 15px rgba(99, 102, 241, 0.6);
        }
      }

      @keyframes closeRotate {
        from {
          transform: rotate(0deg);
        }
        to {
          transform: rotate(360deg);
        }
      }

      @keyframes labelFloat {
        0%, 100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-2px);
        }
      }

      @keyframes inputPulse {
        0%, 100% {
          box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.2);
        }
        50% {
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }
      }

      @keyframes cancelFloat {
        0%, 100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-3px);
        }
      }

      @keyframes createPulse {
        0%, 100% {
          transform: scale(1);
          box-shadow: 0 4px 12px rgba(107, 114, 128, 0.3);
        }
        50% {
          transform: scale(1.05);
          box-shadow: 0 6px 20px rgba(107, 114, 128, 0.5);
        }
      }
    `}</style>
  );
}
