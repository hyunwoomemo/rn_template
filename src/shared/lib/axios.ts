import axios from 'axios';

axios.defaults.baseURL = "http://localhost:3000"
// axios.defaults.baseURL = "http://mute-back-production.up.railway.app"

axios.interceptors.request.use((config) => {

  const token = "";

  config.headers.Authorization = `Bearer ${token}`;

  return config
});

axios.interceptors.response.use(config => {

  return config
});

export const request = {
  get: (url: string, options?: any) => axios.get(url, options).then(res => res.data),
  post: (url: string, data: any, options?:any) => axios.post(url, data, options).then(res => res.data)
}

