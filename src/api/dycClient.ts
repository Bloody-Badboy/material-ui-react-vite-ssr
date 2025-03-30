import axios from 'axios';
import { HttpsAgent } from 'agentkeepalive';

const keepaliveAgent = new HttpsAgent({
  maxSockets: 100,
  maxFreeSockets: 10,
  timeout: 60000, // active socket keepalive for 60 seconds
  freeSocketTimeout: 30000, // free socket keepalive for 30 seconds
});

export const dycApi = axios.create({
  baseURL: 'https://dyc.travellerpassllc.com/wsDiscover1.6Live',
  headers: {
    'Content-Type': 'application/json',
    'X-API-KEY': '7t9f798b765gge89f45e5ef9150fa073f8a61b78',
    uCurrency: 'AED',
  },
  httpsAgent: keepaliveAgent,
});

dycApi.interceptors.request.use((x) => {
  // to avoid overwriting if another interceptor
  // already defined the same object (meta)
  x.meta = x.meta || {};
  x.meta.requestStartedAt = new Date().getTime();
  return x;
});

dycApi.interceptors.response.use(
  (x) => {
    console.log(
      `Execution time for: ${x.config.url} - ${new Date().getTime() - x.config.meta.requestStartedAt} ms`,
    );
    return x;
  },
  // Handle 4xx & 5xx responses
  (x) => {
    console.error(
      `Execution time for: ${x.config.url} - ${new Date().getTime() - x.config.meta.requestStartedAt} ms`,
    );
    throw x;
  },
);
