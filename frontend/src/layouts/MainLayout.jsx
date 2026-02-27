import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Dashboard' },
  { path: '/masters', label: 'Masters' },
  { path: '/opd', label: 'OPD' },
  { path: '/ipd', label: 'IPD' },
  { path: '/billing', label: 'Billing' },
  { path: '/nursing-station', label: 'Nursing Station' },
  { path: '/lab', label: 'Lab' },
  { path: '/pharmacy', label: 'Pharmacy' },
  { path: '/radiology', label: 'Radiology' }
];

function MainLayout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h1>HIMS</h1>
        <p className="subtitle">Healthcare Information Management System</p>
        <nav>
          {navItems.map((item) => (
            <NavLink
              end={item.path === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              key={item.path}
              to={item.path}
            >
              {item.label}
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
