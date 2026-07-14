import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Tags, Package, Users, MessageSquare, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/books', label: 'Books', icon: BookOpen },
  { to: '/admin/categories', label: 'Categories', icon: Tags },
  { to: '/admin/orders', label: 'Orders', icon: Package },
  { to: '/admin/users', label: 'Customers', icon: Users },
  { to: '/admin/messages', label: 'Messages', icon: MessageSquare },
];

const AdminLayout = () => {
  const { admin, logout } = useAuth();

  return (
    <div className="min-h-screen flex bg-paper text-ink font-body">
      <aside className="w-64 border-r border-hairline flex flex-col">
        <div className="h-20 flex items-center px-6 border-b border-hairline">
          <span className="font-display text-xl">Aldine CMS</span>
        </div>
        <nav className="flex-1 py-6 space-y-1 px-3">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${
                  isActive ? 'bg-ink text-paper' : 'text-stone hover:bg-hairline/40 hover:text-ink'
                }`
              }
            >
              <Icon size={16} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-hairline">
          <p className="text-xs text-stone mb-2">Signed in as</p>
          <p className="text-sm font-medium mb-3">{admin?.name}</p>
          <button onClick={logout} className="flex items-center gap-2 text-sm text-stone hover:text-red-700">
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
