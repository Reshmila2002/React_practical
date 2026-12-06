import { Link } from 'react-router-dom';
export default function Header() {
  return <header className="navbar navbar-dark bg-primary"><div className="container gap-3">
    <Link className="navbar-brand" to="/">Employee Management System</Link>
    <nav className="d-flex gap-3"><Link to="/" className="text-white">Employees</Link><Link to="/employees" className="text-white">Portal</Link><Link to="/lessons/1" className="text-white">Lessons</Link><Link to="/report" className="text-white">PDF report</Link></nav>
  </div></header>;
}
