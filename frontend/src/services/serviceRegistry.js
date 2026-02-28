export const serviceRegistry = [
  {
    key: 'masters',
    label: 'Masters',
    icon: '🗂️',
    description: 'Master setup for doctors, departments, and hospital defaults.',
    defaultUrl: 'http://localhost:4001/api/masters'
  },
  {
    key: 'opd',
    label: 'OPD',
    icon: '🩺',
    description: 'Outpatient triage, queue, and consultation flow.',
    defaultUrl: 'http://localhost:4002/api/opd'
  },
  {
    key: 'ipd',
    label: 'IPD',
    icon: '🛏️',
    description: 'Inpatient admissions, stay management, and discharge status.',
    defaultUrl: 'http://localhost:4003/api/ipd'
  },
  {
    key: 'billing',
    label: 'Billing',
    icon: '💳',
    description: 'Invoices, packages, insurance adjustments, and payments.',
    defaultUrl: 'http://localhost:4004/api/billing'
  },
  {
    key: 'nursing-station',
    label: 'Nursing Station',
    icon: '👩‍⚕️',
    description: 'Bedside care tasks, vitals tracking, and nurse handovers.',
    defaultUrl: 'http://localhost:4005/api/nursing-station'
  },
  {
    key: 'lab',
    label: 'Lab',
    icon: '🧪',
    description: 'Sample collection, test processing, and report status.',
    defaultUrl: 'http://localhost:4006/api/lab'
  },
  {
    key: 'pharmacy',
    label: 'Pharmacy',
    icon: '💊',
    description: 'Medication dispensing, stock visibility, and prescriptions.',
    defaultUrl: 'http://localhost:4007/api/pharmacy'
  },
  {
    key: 'radiology',
    label: 'Radiology',
    icon: '🩻',
    description: 'Scan scheduling, imaging workflow, and report lifecycle.',
    defaultUrl: 'http://localhost:4008/api/radiology'
  }
];

export const serviceRegistryMap = serviceRegistry.reduce((acc, service) => {
  acc[service.key] = service;
  return acc;
}, {});
