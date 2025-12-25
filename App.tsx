
import React, { useState, useEffect } from 'react';
import { User, UserRole, ViewType } from './types';
import { store } from './services/mockStore';
import { Icons } from './constants';
import Dashboard from './components/Dashboard';
import ProductCatalog from './components/ProductCatalog';
import InventoryManagement from './components/InventoryManagement';
import OrderManagement from './components/OrderManagement';
import LowStockAlerts from './components/LowStockAlerts';
import Reports from './components/Reports';
import UserManagement from './components/UserManagement';
import Login from './components/Login';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('DASHBOARD');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Load user from session if available
  useEffect(() => {
    const saved = localStorage.getItem('oms_session');
    if (saved) {
      try {
        const parsedUser = JSON.parse(saved);
        if (parsedUser && parsedUser.id) {
          setUser(parsedUser);
        }
      } catch (e) {
        console.error("Session restore failed", e);
        localStorage.removeItem('oms_session');
      }
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('oms_session', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('oms_session');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const NavItem: React.FC<{ view: ViewType; label: string; icon: React.ReactNode; roles?: UserRole[] }> = ({ view, label, icon, roles }) => {
    // Check role safely against the logged-in user
    if (roles && user && !roles.includes(user.role)) return null;
    
    const active = currentView === view;
    return (
      <button
        onClick={() => setCurrentView(view)}
        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
          active ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
        }`}
      >
        {icon}
        <span className={`${!sidebarOpen && 'hidden'} font-medium whitespace-nowrap`}>{label}</span>
      </button>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className={`bg-slate-900 text-white transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-6 flex items-center justify-between">
          {sidebarOpen && <h1 className="text-xl font-bold tracking-tight">OmniStock <span className="text-blue-500">OMS</span></h1>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 hover:bg-slate-800 rounded">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto mt-4">
          <NavItem view="DASHBOARD" label="Dashboard" icon={<Icons.Dashboard />} />
          <NavItem view="CATALOG" label="Catalog" icon={<Icons.Catalog />} roles={[UserRole.ADMIN, UserRole.MANAGER, UserRole.SALES]} />
          <NavItem view="INVENTORY" label="Inventory" icon={<Icons.Inventory />} roles={[UserRole.ADMIN, UserRole.MANAGER]} />
          <NavItem view="ORDERS" label="Orders" icon={<Icons.Orders />} roles={[UserRole.ADMIN, UserRole.SALES, UserRole.MANAGER]} />
          <NavItem view="ALERTS" label="Low Stock" icon={<Icons.Alerts />} roles={[UserRole.ADMIN, UserRole.MANAGER]} />
          <NavItem view="REPORTS" label="Reports" icon={<Icons.Reports />} roles={[UserRole.ADMIN, UserRole.MANAGER]} />
          <NavItem view="USERS" label="Users" icon={<Icons.Users />} roles={[UserRole.ADMIN]} />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className={`flex items-center ${sidebarOpen ? 'space-x-3' : 'justify-center'} mb-4`}>
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold text-sm flex-shrink-0">
              {user.name[0]}
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <p className="text-xs text-slate-400 truncate">{user.role}</p>
              </div>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <h2 className="text-lg font-semibold text-slate-800">
            {currentView.charAt(0) + currentView.slice(1).toLowerCase().replace('_', ' ')}
          </h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-slate-500 hidden sm:inline">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {currentView === 'DASHBOARD' && <Dashboard user={user} />}
          {currentView === 'CATALOG' && <ProductCatalog user={user} />}
          {currentView === 'INVENTORY' && <InventoryManagement user={user} />}
          {currentView === 'ORDERS' && <OrderManagement user={user} />}
          {currentView === 'ALERTS' && <LowStockAlerts user={user} />}
          {currentView === 'REPORTS' && <Reports user={user} />}
          {currentView === 'USERS' && <UserManagement user={user} />}
        </div>
      </main>
    </div>
  );
};

export default App;
