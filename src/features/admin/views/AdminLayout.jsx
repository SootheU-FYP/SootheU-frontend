import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, MessageSquare, LayoutDashboard, LogOut, ChevronRight } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { Button } from '../../../components/ui/button';
import { useNavigate } from 'react-router-dom';

const adminNavLinks = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Therapists', href: '/admin/therapists', icon: Users },
  { label: 'Feedback', href: '/admin/feedback', icon: MessageSquare },
];

export default function AdminLayout({ children, title, subtitle }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-primary/10">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900 text-white shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/admin" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <img src="/sootheu-logo.svg" alt="SootheU logo" className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <span className="text-xl font-bold font-display">SootheU</span>
                <span className="ml-2 text-xs bg-primary/20 text-primary-foreground px-2 py-0.5 rounded-full">
                  Admin
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-6">
              <span className="text-sm text-slate-300">Welcome, {user?.name || 'Admin'}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-slate-300 hover:text-white"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex pt-[72px]">
        <aside className="fixed left-0 top-[72px] bottom-0 w-64 bg-slate-800 text-white p-4">
          <nav className="space-y-2">
            {adminNavLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{link.label}</span>
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                </Link>
              );
            })}
          </nav>

          <div className="absolute bottom-4 left-4 right-4">
            <Link to="/dashboard">
              <Button
                variant="outline"
                className="w-full text-slate-300 border-slate-600 hover:bg-slate-700"
              >
                Back to App
              </Button>
            </Link>
          </div>
        </aside>

        <main className="flex-1 ml-64 p-8">
          {title && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold font-display text-slate-900">{title}</h1>
              {subtitle && <p className="text-slate-600 mt-1">{subtitle}</p>}
            </motion.div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
