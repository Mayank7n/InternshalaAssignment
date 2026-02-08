'use client';

import { motion } from 'framer-motion';
import AuthGuard from '../../components/AuthGuard';
import AppNavbar from '../../components/AppNavbar';
import TasksPanel from '../../components/tasks/TasksPanel';

export default function DashboardPage() {
  return (
    <AuthGuard>
      <div className="min-vh-100 position-relative" style={{ 
        backgroundColor: '#ffffff',
        overflow: 'hidden'
      }}>
        {/* Content */}
        <div className="position-relative" style={{ zIndex: 10 }}>
          <AppNavbar />

          <div className="container py-4">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
              <TasksPanel />
            </motion.div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
