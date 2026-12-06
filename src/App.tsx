import { useEffect } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import AddEmployeeComponent from './components/AddEmployeeComponent';
import LessonPage from './LessonPage';
import Report from './Report';
import { lessons } from './lessons';

function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { document.title = 'PS/2022/107 | React Practical'; window.scrollTo(0, 0); }, [pathname]);
  return <div className="app-shell"><Header /><div className="container py-4 flex-grow-1">
    <div className="student-banner mb-3">Assignment 03 · Student Number: <strong>PS/2022/107</strong></div>
    <nav className="lesson-nav mb-4" aria-label="React lessons">{lessons.map((title, i) => <NavLink key={title} title={title} to={`/lessons/${i + 1}`}>Lesson {i + 1}</NavLink>)}</nav>
    <main><Routes>
      <Route path="/" element={<ListEmployeeComponent />} />
      <Route path="/employees" element={<h3 className="text-primary text-center">Welcome to the Employees Portal</h3>} />
      <Route path="/add-employee" element={<AddEmployeeComponent key="add" />} />
      <Route path="/update-employee/:id" element={<AddEmployeeComponent key={pathname} />} />
      <Route path="/lessons/:number" element={<LessonPage key={pathname} />} />
      <Route path="/lessons/7/add-employee" element={<AddEmployeeComponent key="console" consoleOnly />} />
      <Route path="/report" element={<Report />} />
      <Route path="*" element={<><h2>Page not found</h2><Link to="/">Back to employees</Link></>} />
    </Routes></main>
  </div><Footer /></div>;
}
export default function App() { return <BrowserRouter><Layout /></BrowserRouter>; }
