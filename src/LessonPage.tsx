import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import HelloWorld from './HelloWorld';
import ListGroup from './components/ListGroup';
import Hi from './components/Hi';
import EmployeeTable from './components/EmployeeTable';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import { lessons } from './lessons';

const cities = ['Colombo', 'Kandy', 'Galle'];
const dummyEmployees = [
  { id: '1', firstName: 'Sandip', lastName: 'Perera', email: 'sandip@example.com' },
  { id: '2', firstName: 'Navod', lastName: 'Gunasinghe', email: 'navod@example.com' },
  { id: '3', firstName: 'Amara', lastName: 'Senarath', email: 'amara@example.com' },
];
export default function LessonPage() {
  const n = Number(useParams().number);
  const [selected, setSelected] = useState('None');
  const location = useLocation();
  if (!lessons[n - 1]) return <h2>Lesson not found</h2>;
  return <><div className="lesson-label">{n === 1 ? 'Lesson 08 / React introduction' : `React Tutorial Part ${String(n).padStart(2, '0')}`}</div>
    <h2 className="mb-4">{lessons[n - 1]}</h2>
    {n === 1 && <HelloWorld />}
    {n === 2 && <><div className="row g-4"><div className="col-md-6"><ListGroup heading="Cities in Sri Lanka" items={cities} onItemClick={city => { setSelected(city); console.log(`Selected city: ${city}`); }} /></div>
      <div className="col-md-6"><ListGroup heading="Independent City List" items={cities} /></div></div>
      <p className="mt-3" role="status">Parent callback - Selected city: {selected}</p><hr /><ListGroup heading="Empty City List" items={[]} /></>}
    {n === 3 && <Hi><h3>Welcome to the React Tutorial</h3><p>This is a reusable component with custom HTML content passed as children!</p></Hi>}
    {n === 4 && <><h3 className="text-primary">Employee List</h3><EmployeeTable employees={dummyEmployees} /></>}
    {n === 5 && <ListEmployeeComponent actions={false} />}
    {n === 6 && <><p>Use the two routes below to demonstrate BrowserRouter, Routes and Route.</p><div className="d-flex gap-3"><Link className="btn btn-primary" to="/">Root employee list</Link><Link className="btn btn-outline-primary" to="/employees">Employees portal</Link></div></>}
    {n === 7 && <>{location.state?.message && <div role="status" className="alert alert-success">{location.state.message}</div>}<p>This lesson logs controlled form values to the console and navigates back. Part 08 saves through the API.</p><Link className="btn btn-primary" to="/lessons/7/add-employee">Add Employee</Link></>}
    {n === 8 && <><p>Add an employee using POST and verify that it appears in the API-backed list.</p><Link className="btn btn-primary me-3" to="/add-employee">Add Employee</Link><Link to="/">Employee list</Link></>}
    {n === 9 && <><p>Update uses GET by ID and PUT. Delete uses DELETE and updates React state without a reload.</p><ListEmployeeComponent /></>}
  </>;
}
