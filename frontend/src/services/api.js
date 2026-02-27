import axios from 'axios';

const baseURLs = {
  masters: 'http://localhost:4001/api/masters',
  opd: 'http://localhost:4002/api/opd',
  ipd: 'http://localhost:4003/api/ipd',
  billing: 'http://localhost:4004/api/billing',
  'nursing-station': 'http://localhost:4005/api/nursing-station',
  lab: 'http://localhost:4006/api/lab',
  pharmacy: 'http://localhost:4007/api/pharmacy',
  radiology: 'http://localhost:4008/api/radiology'
};

export const fetchServiceData = async (serviceName) => {
  const response = await axios.get(baseURLs[serviceName]);
  return response.data;
};

export const createServiceRecord = async (serviceName, payload) => {
  const response = await axios.post(baseURLs[serviceName], payload);
  return response.data;
};
