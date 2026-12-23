import axios from "axios";

const instance = axios.create({
    baseURL:import.meta.env.VITE_URL,
    withCredentials: true
});

instance.interceptors.response.use(response => {
   return response;
}, error => {
  if (error.response.status === 401) {
   console.log("Your not login");
  }
  return error;
});

export default instance;