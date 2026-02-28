import axios from 'axios';
import { serviceRegistryMap } from './serviceRegistry';

const apiGatewayBaseUrl = import.meta.env.VITE_API_BASE_URL;

const resolveServiceUrl = (serviceName) => {
  if (apiGatewayBaseUrl) {
    return `${apiGatewayBaseUrl.replace(/\/$/, '')}/api/${serviceName}`;
  }

  return serviceRegistryMap[serviceName].defaultUrl;
};

export const fetchServiceData = async (serviceName) => {
  const response = await axios.get(resolveServiceUrl(serviceName));
  return response.data;
};

export const createServiceRecord = async (serviceName, payload) => {
  const response = await axios.post(resolveServiceUrl(serviceName), payload);
  return response.data;
};
