import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Moon, Sun, User, LayoutDashboard, Receipt, TrendingUp, Menu, X } from 'lucide-react';

const Layout = () => {
  const { role, setRole, theme, toggleTheme } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard, testId: 'nav-dashboard' },
    { path: '/transactions', label: 'Transactions', icon: Receipt, testId: 'nav-transactions' },
    { path: '/insights', label: 'Insights', icon: TrendingUp, testId: 'nav-insights' }
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{
      backgroundColor: theme === 'light' ? '#F7F8F6' : '#111412'
    }}>
      {/* Top Header with Role and Theme */}
      <header className="border-b" style={{
        backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
        borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
      }}>
        <div className="flex items-center justify-between p-4">
          {/* Left: Title and Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              data-testid="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg"
              style={{
                backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E'
              }}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" style={{ color: theme === 'light' ? '#1A1D1A' : '#F7F8F6' }} />
              ) : (
                <Menu className="w-5 h-5" style={{ color: theme === 'light' ? '#1A1D1A' : '#F7F8F6' }} />
              )}
            </button>
            <h1 className="text-xl md:text-2xl tracking-tight" style={{
              fontFamily: 'Manrope, sans-serif',
              fontWeight: 700,
              color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
            }}>
              Zorvyn Dashboard
            </h1>
          </div>

          {/* Right: Role and Theme Controls */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Role Selector */}
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger 
                data-testid="role-selector"
                className="w-24 md:w-32 rounded-full border h-9" 
                style={{
                  backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E',
                  borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                  color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                  fontFamily: 'IBM Plex Sans, sans-serif',
                  fontSize: '14px'
                }}
              >
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent style={{
                backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
              }}>
                <SelectItem value="viewer" data-testid="role-viewer">Viewer</SelectItem>
                <SelectItem value="admin" data-testid="role-admin">Admin</SelectItem>
              </SelectContent>
            </Select>

            {/* Theme Toggle */}
            <button
              data-testid="theme-toggle"
              onClick={toggleTheme}
              className="p-2 rounded-full transition-all duration-200 hover:-translate-y-1"
              style={{
                backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E'
              }}
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" style={{ color: '#3E5743' }} />
              ) : (
                <Sun className="w-5 h-5" style={{ color: '#D4E1C9' }} />
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Desktop & Mobile */}
        <aside className={`
          ${isMobileMenuOpen ? 'flex' : 'hidden'} md:flex
          flex-col
          fixed md:relative inset-0 md:inset-auto z-40 md:z-auto
          w-64 border-r
        `} style={{
          backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
          borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
          top: isMobileMenuOpen ? '73px' : '0',
          height: isMobileMenuOpen ? 'calc(100vh - 73px)' : '100vh'
        }}>
          {/* Desktop Header */}
          <div className="hidden md:block p-6 border-b" style={{
            borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
          }}>
            <p className="text-sm" style={{
              fontFamily: 'IBM Plex Sans, sans-serif',
              color: theme === 'light' ? '#5C665D' : '#A3B19B'
            }}>
              Track your finances
            </p>
          </div>

          {/* Navigation */}
          <nav className="px-3 py-6 flex-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                data-testid={item.testId}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 mb-2 rounded-lg transition-all duration-200
                  ${isActive ? 'shadow-sm' : 'hover:-translate-y-0.5'}
                `}
                style={({ isActive }) => ({
                  backgroundColor: isActive 
                    ? (theme === 'light' ? '#3E5743' : '#D4E1C9')
                    : 'transparent',
                  color: isActive
                    ? (theme === 'light' ? '#FFFFFF' : '#1A1D1A')
                    : (theme === 'light' ? '#1A1D1A' : '#F7F8F6'),
                  fontFamily: 'IBM Plex Sans, sans-serif',
                  fontWeight: isActive ? 600 : 400
                })}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
