import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import {
  Leaf,
  Menu,
  X,
  Home,
  Calendar,
  MessageCircle,
  Heart,
  BarChart3,
  Bell,
  LogOut,
  User,
  Laugh,
  HelpCircle,
  Star,
  Shield,
  HeartHandshake,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const AppNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout, isAdmin, isTherapist } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const userNavLinks = [
    { label: 'Dashboard', href: '/dashboard', icon: Home },
    { label: 'Find Therapists', href: '/therapists', icon: HeartHandshake },
    { label: 'Appointments', href: '/appointments', icon: Calendar },
    { label: 'AI Chat', href: '/chatbot', icon: MessageCircle },
    { label: 'Coping Tools', href: '/coping-mechanisms', icon: Heart },
    { label: 'Mood Tracker', href: '/mood-tracker', icon: BarChart3 },
  ];

  const therapistNavLinks = [
    { label: 'Dashboard', href: '/therapist/dashboard', icon: Home },
    { label: 'Reports', href: '/therapist/report', icon: BarChart3 },
    { label: 'Appointments', href: '/appointments', icon: Calendar },
    { label: 'Calendar', href: '/therapist/calendar', icon: Calendar },
    { label: 'Patients', href: '/therapist/patients', icon: User },
    { label: 'Messages', href: '/message', icon: MessageCircle },
  ];

  const navLinks = isTherapist ? therapistNavLinks : userNavLinks;

  const userMoreLinks = [
    { label: 'Daily Jokes', href: '/jokes', icon: Laugh },
    { label: 'FAQ & Help', href: '/faq', icon: HelpCircle },
    { label: 'Reviews', href: '/reviews', icon: Star },
  ];

  const therapistMoreLinks = [{ label: 'Settings', href: '/profile-setting', icon: User }];

  const moreLinks = isTherapist ? therapistMoreLinks : userMoreLinks;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (href) => location.pathname === href;

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/50"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            to={isTherapist ? '/therapist/dashboard' : '/dashboard'}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl gradient-lavender flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-shadow">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold font-display text-foreground">SootheU</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-medium font-display ${
                    isActive(link.href)
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="font-display text-muted-foreground">
                  More
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {moreLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <DropdownMenuItem key={link.href} onClick={() => navigate(link.href)}>
                      <Icon className="w-4 h-4 mr-2" />
                      {link.label}
                    </DropdownMenuItem>
                  );
                })}
                {isAdmin && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate('/admin')} className="text-primary">
                      <Shield className="w-4 h-4 mr-2" />
                      Admin Portal
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/notifications">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
              </Button>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-display">{user?.name || 'User'}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>
                  <User className="w-4 h-4 mr-2" />
                  <Button
                    variant="primary"
                    onClick={() =>
                      navigate(isTherapist ? '/therapist/settings' : '/profile-setting')
                    }
                  >
                    Profile
                  </Button>
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem onClick={() => navigate('/admin')}>
                    <Shield className="w-4 h-4 mr-2" />
                    Admin Portal
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-foreground"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-4 pb-4 border-t border-border/50 pt-4"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium font-display ${
                      isActive(link.href)
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="w-5 h-5" />
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-2 mt-2 border-t border-border/50">
                <p className="text-xs text-muted-foreground px-4 mb-2">More</p>
                {moreLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.label}
                      to={link.href}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/5 font-medium font-display"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Icon className="w-5 h-5" />
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <Link
                to="/notifications"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/5 font-medium font-display"
                onClick={() => setIsMenuOpen(false)}
              >
                <Bell className="w-5 h-5" />
                Notifications
              </Link>

              {isAdmin && (
                <Link
                  to="/admin"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-primary hover:bg-primary/5 font-medium font-display"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Shield className="w-5 h-5" />
                  Admin Portal
                </Link>
              )}

              <div className="pt-4 border-t border-border/50 mt-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-destructive"
                  onClick={handleLogout}
                >
                  <LogOut className="w-5 h-5 mr-3" />
                  Sign Out
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default AppNavbar;
