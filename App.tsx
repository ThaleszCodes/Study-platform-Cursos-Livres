
import React from 'react';
import { HashRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';

// Layout principal com Header e Footer
const MainLayout: React.FC = () => (
  <div className="flex flex-col min-h-screen">
    <Header />
    <main className="flex-grow">
      <Outlet />
    </main>
    <Footer />
  </div>
);

// Rota protegida que exige autenticação
const ProtectedRoute: React.FC = () => {
    const authContext = React.useContext(AuthContext);

    if (!authContext) {
        return <Navigate to="/auth" replace />;
    }
    
    const { isAuthenticated, loading } = authContext;

    if (loading) {
        return <div className="flex justify-center items-center h-screen"><p className="text-lg">Verificando autenticação...</p></div>;
    }
  
    return isAuthenticated ? <Outlet /> : <Navigate to="/auth" replace />;
};


const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<DashboardPage />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;
