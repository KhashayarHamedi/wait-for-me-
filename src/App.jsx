import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import LandingPage from './components/LandingPage';
import ClientDashboard from './components/ClientDashboard';
import WaiterDashboard from './components/WaiterDashboard';
import AdminDashboard from './components/AdminDashboard';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-berlin-dark">
        <Navigation />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/client" element={<ClientDashboard />} />
            <Route path="/waiter" element={<WaiterDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </motion.div>
      </div>
    </Router>
  );
}

export default App;
