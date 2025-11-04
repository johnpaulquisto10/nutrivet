import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: '📊' },
    { to: '/animals', label: 'Animals', icon: '🐄' },
    { to: '/report', label: 'Report', icon: '📝' },
    { to: '/map', label: 'Map', icon: '📍' },
    { to: '/profile', label: 'Profile', icon: '👤' },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { to: '/admin/users', label: 'Users', icon: '👥' },
    { to: '/admin/feeds', label: 'Feeds', icon: '🌾' },
    { to: '/admin/reports', label: 'Reports', icon: '📋' },
    { to: '/admin/advisories', label: 'Advisories', icon: '📢' },
  ];

  const links = isAdmin ? adminLinks : userLinks;

  return (
    <nav className="bg-primary-700 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to={isAdmin ? '/admin/dashboard' : '/dashboard'} className="flex items-center space-x-2">
            <span className="text-2xl font-bold">NutriVet</span>
            <span className="text-sm text-primary-200">DA-BAI</span>
          </Link>

          <div className="flex items-center space-x-4">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-primary-600 transition-colors"
              >
                {link.icon} {link.label}
              </Link>
            ))}
            
            {user && (
              <div className="flex items-center space-x-4 ml-4 border-l pl-4">
                <span className="text-sm">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 bg-red-600 hover:bg-red-700 rounded-md text-sm font-medium transition-colors"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

