import axios from "axios";

const url = "http://127.0.0.1:5000";

export const api = axios.create({
  baseURL: url,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (data) => {
    const token = localStorage.getItem("token");
    if (token) {
      data.headers.Authorization = `Bearer ${token}`;
    }
    return data;
  },
  (error) => Promise.reject(error),
);
