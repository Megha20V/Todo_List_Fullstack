import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from "./pages/Login.js";
import Register from './pages/Register.js';
import Admin from './pages/admin.js';
import Dashboard from './pages/dashboard.js';
import AdminDashboard from './pages/adminDashboard.js';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Navigate to="/" replace />}/>
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
        <Route path='/dashboard' element={<Dashboard/>} />
        <Route path='/adminDashboard' element={<AdminDashboard/>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
