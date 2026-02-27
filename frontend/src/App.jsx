import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardPage from './pages/DashboardPage';
import ServicePage from './pages/ServicePage';

const services = [
  'masters',
  'opd',
  'ipd',
  'billing',
  'nursing-station',
  'lab',
  'pharmacy',
  'radiology'
];

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<DashboardPage />} />
        {services.map((serviceName) => (
          <Route
            key={serviceName}
            path={`/${serviceName}`}
            element={<ServicePage serviceName={serviceName} />}
          />
        ))}
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
