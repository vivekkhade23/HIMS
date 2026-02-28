import { serviceRegistry } from '../services/serviceRegistry';

const highlights = [
  { title: 'Today OPD Visits', value: '182', note: '+14% from yesterday' },
  { title: 'Current IPD Occupancy', value: '76%', note: '114 of 150 beds occupied' },
  { title: 'Lab Turnaround Time', value: '41m', note: 'Average sample-to-report cycle' },
  { title: 'Daily Collections', value: '₹4.8L', note: 'Billing + pharmacy combined' }
];

const patientFlowData = [
  { label: 'Mon', value: 120 },
  { label: 'Tue', value: 145 },
  { label: 'Wed', value: 138 },
  { label: 'Thu', value: 162 },
  { label: 'Fri', value: 176 },
  { label: 'Sat', value: 158 },
  { label: 'Sun', value: 132 }
];

const departmentLoad = [
  { name: 'Emergency', occupancy: 88 },
  { name: 'General Ward', occupancy: 76 },
  { name: 'ICU', occupancy: 69 },
  { name: 'Pediatrics', occupancy: 57 }
];

const billingMix = [
  { label: 'Insurance', value: 52, color: '#0f4c81' },
  { label: 'Cash', value: 31, color: '#2f855a' },
  { label: 'Corporate', value: 17, color: '#7b2cbf' }
];

const recentEvents = [
  { time: '10:05 AM', module: 'OPD', activity: '42 consultations completed' },
  { time: '10:18 AM', module: 'Lab', activity: '17 reports published to EMR' },
  { time: '10:31 AM', module: 'Pharmacy', activity: '36 prescriptions dispensed' },
  { time: '10:46 AM', module: 'Billing', activity: '12 discharges finalized' }
];

function DashboardPage() {
  return (
    <section>
      <header className="hero-banner">
        <div>
          <h2>Welcome to HIMS Command Center</h2>
          <p>
            Real-time clinical and operational analysis for reception, nursing,
            diagnostics, pharmacy, and finance teams.
          </p>
        </div>
        <span className="badge">Live Analytics</span>
      </header>

      <div className="grid highlight-grid">
        {highlights.map((item) => (
          <article className="info-box" key={item.title}>
            <p className="metric-value">{item.value}</p>
            <h3>{item.title}</h3>
            <p>{item.note}</p>
          </article>
        ))}
      </div>

      <div className="analytics-grid">
        <article className="analytics-card">
          <h3>Weekly Patient Flow</h3>
          <p className="card-subtitle">OPD registrations trend</p>
          <div className="trend-bars">
            {patientFlowData.map((item) => (
              <div className="trend-item" key={item.label}>
                <div className="trend-value">{item.value}</div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ height: `${(item.value / 200) * 100}%` }} />
                </div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="analytics-card">
          <h3>Department Load</h3>
          <p className="card-subtitle">Current occupancy utilization</p>
          <div className="progress-list">
            {departmentLoad.map((item) => (
              <div className="progress-item" key={item.name}>
                <div className="progress-head">
                  <span>{item.name}</span>
                  <strong>{item.occupancy}%</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${item.occupancy}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="analytics-card">
          <h3>Revenue Mix</h3>
          <p className="card-subtitle">Today by payment channel</p>
          <div className="donut-wrap">
            <div
              className="donut"
              style={{
                background:
                  'conic-gradient(#0f4c81 0 52%, #2f855a 52% 83%, #7b2cbf 83% 100%)'
              }}
            />
            <ul className="legend-list">
              {billingMix.map((item) => (
                <li key={item.label}>
                  <span className="legend-dot" style={{ background: item.color }} />
                  {item.label} <strong>{item.value}%</strong>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>

      <div className="split-grid">
        <article className="service-card">
          <h3>Recent Operational Events</h3>
          <table className="event-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Module</th>
                <th>Activity</th>
              </tr>
            </thead>
            <tbody>
              {recentEvents.map((event) => (
                <tr key={`${event.time}-${event.module}`}>
                  <td>{event.time}</td>
                  <td>{event.module}</td>
                  <td>{event.activity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>

        <article className="service-card">
          <h3>Hospital Modules</h3>
          <div className="module-list">
            {serviceRegistry.map((service) => (
              <div className="module-item" key={service.key}>
                <span>
                  {service.icon} {service.label}
                </span>
                <small>{service.description}</small>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export default DashboardPage;
