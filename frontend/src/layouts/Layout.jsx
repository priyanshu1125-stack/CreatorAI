import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { FiHome, FiEdit3, FiCalendar, FiSettings, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';

const SidebarLink = ({ to, icon: Icon, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        isActive 
            ? 'bg-primary/20 text-primary font-medium' 
            : 'text-gray-400 hover:bg-surface hover:text-white'
      }`
    }
  >
    <Icon className="text-xl" />
    <span>{children}</span>
  </NavLink>
);

export const Layout = () => {
    const { logout } = useAuth();

    return (
        <div className="flex h-screen bg-background text-gray-100 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 flex-shrink-0 bg-surface border-r border-gray-800 flex flex-col mt-0">
                <div className="p-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-white shadow-lg shadow-primary/30">
                        C
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-white">CreatorAI</h1>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    <SidebarLink to="/dashboard" icon={FiHome}>Dashboard</SidebarLink>
                    <SidebarLink to="/generate" icon={FiEdit3}>Generate Content</SidebarLink>
                    <SidebarLink to="/calendar" icon={FiCalendar}>Content Calendar</SidebarLink>
                    <SidebarLink to="/settings" icon={FiSettings}>Settings</SidebarLink>
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <button 
                        onClick={logout}
                        className="flex items-center gap-3 px-4 py-3 w-full text-left text-gray-400 hover:text-red-400 hover:bg-surface rounded-xl transition-colors"
                    >
                        <FiLogOut className="text-xl" />
                        <span>Log Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col relative overflow-hidden">
                <header className="h-16 flex items-center justify-between px-8 border-b border-gray-800 bg-background/50 backdrop-blur-md z-10 sticky top-0">
                    <div className="text-sm text-gray-400">Welcome back, Creator</div>
                    <div className="w-8 h-8 rounded-full bg-gray-800 border border-gray-700"></div>
                </header>
                
                <div className="flex-1 overflow-y-auto p-8 relative">
                   {/* Background Glow */}
                   <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
                   
                   <Outlet />
                </div>
            </main>
        </div>
    );
};
