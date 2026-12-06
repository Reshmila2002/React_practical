import type { Employee } from '../types';
export default function EmployeeTable({ employees, onUpdate, onDelete, disabled = false }: {
  employees: Employee[]; onUpdate?: (id: string) => void; onDelete?: (id: string) => void; disabled?: boolean;
}) {
  return <div className="table-responsive"><table className="table table-bordered table-striped align-middle">
    <thead className="table-dark"><tr><th>ID</th><th>First Name</th><th>Last Name</th><th>Email</th>{onUpdate && <th>Actions</th>}</tr></thead>
    <tbody>{employees.map(e => <tr key={e.id}><td>{e.id}</td><td>{e.firstName}</td><td>{e.lastName}</td><td>{e.email}</td>{onUpdate && <td>
      <button disabled={disabled} className="btn btn-primary btn-sm me-2" onClick={() => onUpdate(e.id)}>Update</button>
      <button disabled={disabled} className="btn btn-danger btn-sm" onClick={() => onDelete?.(e.id)}>Delete</button>
    </td>}</tr>)}</tbody></table>{employees.length === 0 && <p>No employees available. Add an employee to get started.</p>}</div>;
}
