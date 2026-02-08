"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-vh-100 d-flex align-items-center bg-gradient-primary">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="card border-0 shadow-2xl"
            >
              <div className="card-body p-5 p-md-7">
                <div className="text-center mb-5">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white mb-4"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="bi bi-check2-square fs-2"></i>
                  </motion.div>
                  
                  <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="display-4 fw-bold mb-3 text-gradient"
                  >
                    Task Manager Pro
                  </motion.h1>
                  
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="lead text-muted mb-4 mx-auto"
                    style={{ maxWidth: "600px" }}
                  >
                    Transform your productivity with secure JWT authentication, lightning-fast task management, and an intuitive dashboard experience.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="row g-4 mb-5"
                >
                  <div className="col-md-4">
                    <div className="text-center">
                      <div className="feature-icon mb-3">
                        <i className="bi bi-shield-check text-primary fs-1"></i>
                      </div>
                      <h5 className="fw-semibold">Secure Auth</h5>
                      <p className="text-muted small">JWT-based authentication with automatic token refresh</p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="text-center">
                      <div className="feature-icon mb-3">
                        <i className="bi bi-lightning-charge text-success fs-1"></i>
                      </div>
                      <h5 className="fw-semibold">Fast CRUD</h5>
                      <p className="text-muted small">Lightning-fast task operations with real-time updates</p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="text-center">
                      <div className="feature-icon mb-3">
                        <i className="bi bi-palette text-info fs-1"></i>
                      </div>
                      <h5 className="fw-semibold">Modern UI</h5>
                      <p className="text-muted small">Beautiful, responsive design with smooth animations</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3"
                >
                  <Link className="btn btn-primary btn-lg px-4 py-3 rounded-pill shadow-lg hover-lift" href="/login">
                    <i className="bi bi-box-arrow-in-right me-2"></i>
                    Get Started
                  </Link>
                  <Link className="btn btn-outline-primary btn-lg px-4 py-3 rounded-pill" href="/register">
                    <i className="bi bi-person-plus me-2"></i>
                    Create Account
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="text-center mt-4"
                >
                  <Link className="btn btn-link text-muted text-decoration-none" href="/dashboard">
                    <i className="bi bi-speedometer2 me-1"></i>
                    View Dashboard Demo
                    <i className="bi bi-arrow-right ms-1"></i>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
