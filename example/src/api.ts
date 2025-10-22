import axios from 'axios';
import { withDevProxy } from 'react-native-dev-proxy';

// Create axios instance with dev proxy
const api = withDevProxy(
  axios.create({
    baseURL: 'http://localhost:8000',
    timeout: 10000,
  }),
  {
    strategy: 'auto',
    log: true,
  }
);

export default api;
