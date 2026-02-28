import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ServiceCard from '../components/ServiceCard';
import { addServiceRecord, loadServiceRecords } from '../features/services/servicesSlice';
import { serviceRegistryMap } from '../services/serviceRegistry';

function ServicePage({ serviceName }) {
  const dispatch = useDispatch();
  const service = serviceRegistryMap[serviceName];

  const records = useSelector((state) => state.services.entities[serviceName] || []);
  const loading = useSelector((state) => state.services.loadingByService[serviceName]);
  const error = useSelector((state) => state.services.errorByService[serviceName]);

  const [formState, setFormState] = useState({ title: '', status: 'active' });

  useEffect(() => {
    dispatch(loadServiceRecords(serviceName));
  }, [dispatch, serviceName]);

  const onSubmit = (event) => {
    event.preventDefault();

    if (!formState.title.trim()) {
      return;
    }

    dispatch(addServiceRecord({ serviceName, payload: formState }));
    setFormState({ title: '', status: 'active' });
  };

  return (
    <section>
      <div className="header-row">
        <div>
          <h2>
            {service?.icon} {service?.label} Service
          </h2>
          <p className="service-description">{service?.description}</p>
        </div>
        <span className="badge">{records.length} records</span>
      </div>

      <form className="form" onSubmit={onSubmit}>
        <input
          aria-label="Title"
          onChange={(event) => setFormState((prev) => ({ ...prev, title: event.target.value }))}
          placeholder={`Add ${serviceName} record`}
          value={formState.title}
        />
        <select
          onChange={(event) => setFormState((prev) => ({ ...prev, status: event.target.value }))}
          value={formState.status}
        >
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <button type="submit">Save Record</button>
      </form>

      {loading && <p>Loading records...</p>}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !records.length ? (
        <article className="empty-state">
          <h3>No records yet</h3>
          <p>Create your first record to begin tracking {service?.label} activities.</p>
        </article>
      ) : (
        <div className="grid cards">
          {records.map((item) => (
            <ServiceCard item={item} key={item.id} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ServicePage;
