import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Inspection from './pages/Inspection';

import PropertiesPage from './pages/PropertiesPage';
import DamageDetectionPage from './pages/DamageDetectionPage';
import MaintenancePage from './pages/MaintenancePage';
import DepositsPage from './pages/DepositsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/inspection" element={<Inspection />} />

        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/damage-detection" element={<DamageDetectionPage />} />
        <Route path="/maintenance" element={<MaintenancePage />} />
        <Route path="/deposits" element={<DepositsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;