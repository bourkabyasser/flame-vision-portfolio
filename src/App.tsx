import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import AdminGuard from './components/AdminGuard';
import AdminNoIndex from './components/AdminNoIndex';
import LoadingSpinner from './components/LoadingSpinner';
import { DURATION, EASE } from './lib/motion';

const AdminPage = React.lazy(() => import('./pages/AdminPage'));

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { duration: DURATION.fast, ease: EASE.apple },
        }}
        exit={{
          opacity: 0,
          y: -4,
          transition: { duration: DURATION.micro, ease: EASE.exit },
        }}
      >
        <Routes location={location}>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/admin"
            element={
              <Suspense
                fallback={
                  <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-3">
                    <LoadingSpinner />
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
                      Loading Admin
                    </span>
                  </div>
                }
              >
                <AdminNoIndex />
                <AdminGuard>
                  <AdminPage />
                </AdminGuard>
              </Suspense>
            }
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
