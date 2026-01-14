import axios from "axios";

// Use import.meta.env for Vite environment variables
const BASE_URL = import.meta.env.VITE_BASE_URL || "http://10.13.173.95:8080/";


export const getAxiosInstance = () => {
  return axios.create({
    baseURL: BASE_URL,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Basic ${btoa("admin:admin")}`, 
    },
  });
};
  

