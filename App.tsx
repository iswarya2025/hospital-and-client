import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import RoutePlanning from './pages/RoutePlanning';
import LiveMap from './pages/LiveMap';
import Weather from './pages/Weather';
import Fuel from './pages/Fuel';
import ShipManagement from './pages/ShipManagement';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

export type Page = 'Dashboard' | 'Route Planning' | 'Live Map' | 'Weather' | 'Fuel' | 'Ships' | 'Reports' | 'Settings';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('Dashboard');

  useEffect(() => {
    const loggedInUser = localStorage.getItem('isLoggedIn');
    if (loggedInUser === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = () => {
    localStorage.setItem('isLoggedIn', 'true');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    setCurrentPage('Dashboard'); // Reset to default page on logout
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Route Planning':
        return <RoutePlanning />;
      case 'Live Map':
        return <LiveMap />;
      case 'Weather':
        return <Weather />;
      case 'Fuel':
        return <Fuel />;
      case 'Ships':
        return <ShipManagement />;
      case 'Reports':
        return <Reports />;
      case 'Settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-[#0A0E1A] text-slate-300">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onLogout={handleLogout} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#0A0E1A] p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;