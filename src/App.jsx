// src/App.jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home'; import Dashboard from
  './pages/Dashboard'; import NotFound from './pages/NotFound';
import Login from './components/Login'; import Register from
  './components/Register'; import ProtectedRoute from
  './components/ProtectedRoute';
export default function App() {
  return (<BrowserRouter>
    <nav style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
      <Link to="/" style={{ marginRight: 12 }}>Home</Link>
      <Link to="/dashboard" style={{ marginRight: 12 }}>Dashboard</Link>
      <Link to="/login" style={{ marginRight: 12 }}>Login</Link>
      <Link to="/register">Register</Link>
    </nav>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard"
        element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>);
}