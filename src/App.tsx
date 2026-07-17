import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
const AdminPage = React.lazy(() => import('./pages/AdminPage'));
import AdminGuard from './components/AdminGuard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/admin"
          element={
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading admin…</div>}>
              <AdminGuard>
                <AdminPage />
              </AdminGuard>
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;