import axios from "axios";

const API_URL = "http://localhost:8080"; // ضع رابط الـ API الخاص بك هنا

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Employees
//deleteEmployee
export const deleteEmployee = (id) => api.delete(`/api/employees/${id}`);
export const updateEmployee = (id, payload) => api.put(`/api/employees/${id}`, payload);

export const getEmployees = () => api.get("/api/employees");
export const addEmployee = (employee) => api.post("/api/employees", employee);

// Departments
export const getDepartments = () => api.get("/api/departments");
export const addDepartment = (department) => api.post("/api/departments", department);

