import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { deleteEmployee, errorText, getEmployees } from '../services/EmployeeService';
import type { Employee } from '../types';
import EmployeeTable from './EmployeeTable';
export default function ListEmployeeComponent({ actions = true }: { actions?: boolean }) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState(useLocation().state?.message || '');
  const navigate = useNavigate();
  useEffect(() => {
    let active = true;
    getEmployees().then(data => { if (active) setEmployees(data); })
      .catch(e => { if (active) setError(errorText(e)); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  async function handleDelete(id: string) {
    setBusy(true); setError(''); setMessage('');
    try { await deleteEmployee(id); setEmployees(prev => prev.filter(e => e.id !== id)); setMessage('Employee deleted successfully.'); }
    catch (e) { setError(errorText(e)); } finally { setBusy(false); }
  }
  return <section><h3 className="text-primary">Employee List</h3>
    {message && <div className="alert alert-success" role="status">{message}</div>}
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    {actions && <button className="btn btn-primary mb-3" onClick={() => navigate('/add-employee')}>Add Employee</button>}
    {loading ? <p role="status">Loading employees…</p> : !error && <EmployeeTable employees={employees} disabled={busy}
      onUpdate={actions ? id => navigate(`/update-employee/${id}`) : undefined} onDelete={handleDelete} />}
  </section>;
}
