import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/Navbar';
import OrderHistoryModal from './components/OrderHistoryModal';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Contact from './pages/Contact';
import { ToastContainer } from 'react-toastify';
import { showToast } from './utils/Toast';  // Import for error toast
import './styles.css';

function App() {
  const [orders, setOrders] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await axios.get('http://localhost/brew_haven/get_orders.php', { timeout: 5000 });
      setOrders(res.data || []);
    } catch (err) {
      console.error('Fetch orders error:', err);
      showToast('Failed to load history. Check server.', 'error');
      setOrders([]);  // Fallback empty
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    fetchOrders();  // Initial load

    // Listen for 'orderPlaced' event to refresh
    const handleOrderPlaced = () => {
      fetchOrders();
    };
    window.addEventListener('orderPlaced', handleOrderPlaced);

    return () => window.removeEventListener('orderPlaced', handleOrderPlaced);
  }, []);

  const refreshOrders = () => fetchOrders();

  return (
    <Router>
      <Navbar 
        orders={orders} 
        fetchOrders={fetchOrders} 
        showHistory={showHistory} 
        setShowHistory={setShowHistory} 
        loadingOrders={loadingOrders}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <ToastContainer />
      <OrderHistoryModal 
        show={showHistory} 
        onHide={() => setShowHistory(false)} 
        orders={orders} 
        refreshOrders={refreshOrders} 
      />
    </Router>
  );
}

export default App;