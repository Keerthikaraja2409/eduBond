import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Home, 
  Users, 
  MessageCircle, 
  User, 
  Settings, 
  LogOut,
  GraduationCap
} from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Search Members', href: '/search', icon: Users },
    { name: 'Connections', href: '/connections', icon: MessageCircle },
    { name: 'Profile', href: '/profile', icon: User },
  ];

  if (user?.userType === 'ADMIN') {
    navigation.push({ name: 'Admin Panel', href: '/admin', icon: Settings });
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="dark-gradient shadow-2xl border-b border-primary-600 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/dashboard" className="flex items-center space-x-3 group">
                <div className="p-2 bg-secondary-500 rounded-lg group-hover:animate-bounce-subtle transition-all duration-300">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <span className="text-2xl font-bold text-textPrimary text-glow">EduBond</span>
              </Link>
            </div>

            <div className="flex items-center space-x-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 ${
                      isActive
                        ? 'bg-secondary-500 text-white glow-effect'
                        : 'text-textPrimary hover:text-accent-400 hover:bg-primary-700'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden md:block">{item.name}</span>
                  </Link>
                );
              })}

              <div className="flex items-center space-x-3 ml-6 pl-6 border-l border-primary-600">
                <div className="flex items-center space-x-3 group">
                  <div className="h-10 w-10 bg-accent-400 rounded-full flex items-center justify-center group-hover:animate-glow transition-all duration-300">
                    <span className="text-background text-sm font-bold">
                      {user?.firstName?.[0]}{user?.lastName?.[0]}
                    </span>
                  </div>
                  <div className="hidden md:block">
                    <p className="text-sm font-medium text-textPrimary">
                      {user?.firstName} {user?.lastName}
                    </p>
                    <p className="text-xs text-accent-400 capitalize font-medium">
                      {user?.userType?.toLowerCase()}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-textSecondary hover:text-accent-400 transition-all duration-300 hover:scale-110 hover:rotate-12"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 min-h-screen animate-fade-in">
        {children}
      </main>
    </div>
  );
};

export default Layout;