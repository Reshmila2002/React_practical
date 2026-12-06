import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { addEmployee, errorText, getEmployeeById, updateEmployee } from '../services/EmployeeService';
import type { EmployeeInput } from '../types';
export default function AddEmployeeComponent({ consoleOnly = false }: { consoleOnly?: boolean }) {
  const { id } = useParams<{ id: string }>();
  const [employee, setEmployee] = useState<EmployeeInput>({ firstName: '', lastName: '', email: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(Boolean(id));
  const [loadFailed, setLoadFailed] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    let active = true;
    if (id) getEmployeeById(id).then(data => { if (active) setEmployee(data); })
      .catch(e => { if (active) { setError(errorText(e)); setLoadFailed(true); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);
  async function handleSubmit(event: FormEvent) {
    event.preventDefault(); setError('');
    if (Object.values(employee).some(value => !value.trim())) { setError('All fields are required!'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employee.email)) { setError('Enter a valid email address.'); return; }
    if (consoleOnly) { console.log(employee); navigate('/lessons/7', { state: { message: 'Form submitted to console. No API request in Part 07.' } }); return; }
    setBusy(true);
    try {
      if (id) await updateEmployee(id, employee); else await addEmployee(employee);
      navigate('/', { state: { message: `Employee ${id ? 'updated' : 'added'} successfully.` } });
    } catch (e) { setError(errorText(e)); } finally { setBusy(false); }
  }
  return <section className="employee-form mx-auto"><h3 className="text-primary text-center">{id ? 'Update Employee' : 'Add Employee'}</h3>
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    {loading ? <p>Loading employee…</p> : <form noValidate onSubmit={handleSubmit} className="card p-4 shadow-sm">
      {(['firstName', 'lastName', 'email'] as const).map((field, i) => <div className="mb-3" key={field}>
        <label className="form-label" htmlFor={field}>{['First Name', 'Last Name', 'Email'][i]}</label>
        <input type={field === 'email' ? 'email' : 'text'} id={field} className="form-control" required value={employee[field]}
          onChange={event => setEmployee(prev => ({ ...prev, [field]: event.target.value }))} />
      </div>)}
      <div className="d-flex gap-2"><button disabled={busy || loadFailed} className="btn btn-primary" type="submit">{busy ? 'Saving…' : id ? 'Update Employee' : 'Add Employee'}</button>
        <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(consoleOnly ? '/lessons/7' : '/')}>Cancel</button></div>
    </form>}
  </section>;
}
