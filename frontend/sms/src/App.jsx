import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import RegistrationForm from './components/Registrationform';
import PaymentPage from './components/PaymentPage';
import ModuleSelection from './components/ModuleSelection';
import StudentDashboard from './components/StudentDashboard';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
          <div className="container">
            <Link className="navbar-brand" to="/">Student Registration System</Link>
            <div className="navbar-nav">
              <Link className="nav-link" to="/">Register</Link>
              <Link className="nav-link" to="/dashboard">Dashboard</Link>
            </div>
          </div>
        </nav>

        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<RegistrationForm />} />
            <Route path="/payment/:studentId/:type" element={<PaymentPage />} />
            <Route path="/modules/:studentId" element={<ModuleSelection />} />
            <Route path="/dashboard" element={<StudentDashboard />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;