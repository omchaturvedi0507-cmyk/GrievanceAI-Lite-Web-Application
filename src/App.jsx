import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import UserDashboard from './components/UserDashboard';
import AdminDashboard from './components/AdminDashboard';
import {
  DEMO_ACCOUNTS,
  loadComplaints,
  loadSession,
  resetComplaints,
  saveComplaints,
  saveSession,
} from './utils/complaints';

export default function App() {
  const [complaints, setComplaints] = useState(() => loadComplaints());
  const [session, setSession] = useState(() => loadSession());
  const [currentPage, setCurrentPage] = useState(() => {
    const saved = loadSession();
    if (saved?.role === 'admin') return 'admin';
    return 'home';
  });

  useEffect(() => {
    saveComplaints(complaints);
  }, [complaints]);

  useEffect(() => {
    saveSession(session);
  }, [session]);

  const handleLogin = (user) => {
    setSession(user);
    setCurrentPage(user.role === 'admin' ? 'admin' : 'user');
  };

  const handleLogout = () => {
    setSession(null);
    setCurrentPage('home');
  };

  const handleGetStarted = () => {
    if (!session) {
      setSession(DEMO_ACCOUNTS.user);
    }
    setCurrentPage('user');
  };

  const handleNavigate = (page) => {
    if (page === 'user' && !session) {
      setSession(DEMO_ACCOUNTS.user);
    }
    if (page === 'admin' && !session) {
      setSession(DEMO_ACCOUNTS.admin);
    }
    setCurrentPage(page);
  };

  const handleAddComplaint = ({
    name,
    title,
    category,
    location,
    description,
    similarToId,
  }) => {
    const nextNumber =
      complaints.reduce((max, item) => {
        const parsed = parseInt(item.id.replace('GRV-', ''), 10);
        return Number.isNaN(parsed) ? max : Math.max(max, parsed);
      }, 1000) + 1;

    const newComplaint = {
      id: `GRV-${nextNumber}`,
      name,
      title,
      category,
      location,
      description,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      similarToId: similarToId || null,
    };

    setComplaints((prev) => [newComplaint, ...prev]);
    return newComplaint;
  };

  const handleUpdateStatus = (id, newStatus) => {
    setComplaints((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  const handleResetDemo = () => {
    const fresh = resetComplaints();
    setComplaints(fresh);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        session={session}
        onLogout={handleLogout}
      />

      <main className="flex-1 bg-slate-50/40">
        {currentPage === 'home' && (
          <HomePage
            complaints={complaints}
            onGetStarted={handleGetStarted}
            onLoginClick={() => setCurrentPage('login')}
          />
        )}

        {currentPage === 'login' && <LoginPage onLogin={handleLogin} />}

        {currentPage === 'user' && (
          <UserDashboard
            complaints={complaints}
            session={session}
            onAddComplaint={handleAddComplaint}
          />
        )}

        {currentPage === 'admin' && (
          <AdminDashboard
            complaints={complaints}
            onUpdateStatus={handleUpdateStatus}
            onResetDemo={handleResetDemo}
          />
        )}
      </main>

      <footer className="border-t border-blue-100 bg-white py-4 text-center text-xs text-slate-500">
        GrievanceAI Lite — Simple Public Complaint Management System
      </footer>
    </div>
  );
}
