import axios from 'axios';
import type { Employee, EmployeeInput } from '../types';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/employees';
export const getEmployees = async () => (await axios.get<Employee[]>(API_URL)).data;
export const addEmployee = async (employee: EmployeeInput) => (await axios.post<Employee>(API_URL, employee)).data;
export const getEmployeeById = async (id: string) => (await axios.get<Employee>(`${API_URL}/${id}`)).data;
export const updateEmployee = async (id: string, employee: EmployeeInput) => (await axios.put<Employee>(`${API_URL}/${id}`, employee)).data;
export const deleteEmployee = async (id: string) => (await axios.delete(`${API_URL}/${id}`)).data;
export function errorText(error: unknown) {
  return axios.isAxiosError(error) ? error.response?.data?.message || 'Cannot connect to the employee API. Start both servers with npm run dev.' : 'An unexpected error occurred.';
}
