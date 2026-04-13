import axios from "axios";

const API = axios.create({
  baseURL: "https://api.hrms.meridian.net.in/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Auth
export const loginUser = (data) => API.post("/auth/login", data);

// Departments
export const getDepartments = () => API.get("/departments/");
export const addDepartment = (data) => API.post("/departments", data);
export const updateDepartment = (id, data) => API.put(`/departments/${id}`, data);
export const deleteDepartment = (id) => API.delete(`/departments/${id}`);

export default API;