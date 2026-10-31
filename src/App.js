import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ReceiptProvider } from './context/ReceiptContext';
import { LayoutDashboard, FileText, History, Settings as SettingsIcon } from 'lucide-react';
import clsx from 'clsx';

import Dashboard from './pages/Dashboard';
import CreateReceipt from './pages/CreateReceipt';
import ReceiptHistory from './pages/ReceiptHistory';
import Settings from './pages/Settings';

const SidebarItem = ({ to, icon: Icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={clsx(
        "flex items-center gap-3 px-3 py-2 rounded-soft font-medium text-[14px] transition-colors",
        isActive ? "bg-surface-container-high text-primary font-semibold" : "text-onSurface-variant hover:bg-surface-container-low"
      )}
    >
      <Icon size={18} className={clsx(isActive ? "text-primary" : "text-onSurface-muted")} />
      {label}
    </Link>
  );
};

const Layout = ({ children }) => {
  return (
    <div className="flex h-screen w-full bg-surface">
      {/* Sidebar */}
      <aside className="w-[240px] flex-shrink-0 border-r border-border bg-surface-white flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <div className="font-bold text-[18px] text-onSurface tracking-tight">Mirza Innovations</div>
        </div>
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem to="/create" icon={FileText} label="Create Receipt" />
          <SidebarItem to="/history" icon={History} label="History" />
          <SidebarItem to="/settings" icon={SettingsIcon} label="Settings" />
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="h-16 md:hidden flex items-center justify-between px-4 border-b border-border bg-surface-white">
          <div className="font-bold text-[16px]">Mirza Innovations</div>
        </header>
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <ReceiptProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<CreateReceipt />} />
            <Route path="/history" element={<ReceiptHistory />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ReceiptProvider>
  );
}

export default App;
