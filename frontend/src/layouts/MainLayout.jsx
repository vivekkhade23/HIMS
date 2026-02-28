import { NavLink, Outlet } from 'react-router-dom';
import { serviceRegistry } from '../services/serviceRegistry';

const navItems = [
  { path: '/', label: 'Dashboard', icon: '🏥' },
  ...serviceRegistry.map((service) => ({
    path: `/${service.key}`,
    label: service.label,
    icon: service.icon
  }))
];

function MainLayout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h1>HIMS</h1>
        <p className="subtitle">Healthcare Information Management System</p>
        <p className="sidebar-tagline">One unified workspace for clinical and administrative teams.</p>
        <nav>
          {navItems.map((item) => (
            <NavLink
              end={item.path === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              key={item.path}
              to={item.path}
            >
              <span>{item.icon}</span> {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
