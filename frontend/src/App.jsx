import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardPage from './pages/DashboardPage';
import ServicePage from './pages/ServicePage';
import { serviceRegistry } from './services/serviceRegistry';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<DashboardPage />} />
        {serviceRegistry.map((service) => (
          <Route
            key={service.key}
            path={`/${service.key}`}
            element={<ServicePage serviceName={service.key} />}
          />
        ))}
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
