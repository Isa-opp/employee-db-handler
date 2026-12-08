import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const saveEmployee = async (employeeData) => {
  const res = await axios.post(`${API_URL}/save`, employeeData);
  return res.data;
};

export const getEmployees = async (params = {}) => {
  const res = await axios.get(API_URL, { params });
  return res.data;
};

export const getEmployeeById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

export const deleteEmployee = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};

export const getDepartments = async () => {
  const res = await axios.get(`${API_URL}/departments/list`);
  return res.data;
};