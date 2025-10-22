import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, ListGroup, Form, Button, Modal, Alert, Table } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { showToast } from '../utils/Toast';

const Menu = () => {
  const [formData, setFormData] = useState({ full_name: '', email: '', date: '', time: '', guests: 1 });
  const [cart, setCart] = useState([]);
  const [orderForm, setOrderForm] = useState({ customer_name: '', customer_email: '' });
  const [showCartModal, setShowCartModal] = useState(false);
  const location = useLocation();

  const handleReserve = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost/brew_haven/reserve.php', formData, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });
      const result = res.data;
      if (result.status === 'success') {
        showToast(result.message);
        setFormData({ full_name: '', email: '', date: '', time: '', guests: 1 });
      } else {
        showToast(result.message || 'Error', 'error');
      }
    } catch (err) {
      showToast('Server error.', 'error');
    }
  };

  // Add to cart
  const addToCart = (item) => {
    const existing = cart.find(c => c.name === item.name);
    if (existing) {
      setCart(cart.map(c => c.name === item.name ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
    showToast(`${item.name} added to cart! (${cart.length + 1} items)`);
  };

  // Remove from cart
  const removeFromCart = (name) => {
    setCart(cart.filter(c => c.name !== name));
  };

  // Open cart modal
  const viewCart = () => {
    if (cart.length === 0) {
      showToast('Cart is empty!', 'info');
      return;
    }
    setShowCartModal(true);
  };

  // Place order
  const placeOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return showToast('Cart is empty!', 'error');
    const itemsJson = JSON.stringify(cart.map(c => ({ name: c.name, price: c.price, qty: c.qty })));
    const total = cart.reduce((sum, c) => sum + (parseFloat(c.price.replace('$', '')) * c.qty), 0).toFixed(2);
    const postData = new URLSearchParams({ ...orderForm, items: itemsJson, total });
    try {
      const res = await axios.post('http://localhost/brew_haven/place_order.php', postData);
      const result = res.data;
      if (result.status === 'success') {
        showToast(result.message);
        setCart([]);
        setOrderForm({ customer_name: '', customer_email: '' });
        setShowCartModal(false);  // Close modal
        // Trigger global history refresh
        window.dispatchEvent(new CustomEvent('orderPlaced'));
      } else {
        showToast(result.message || 'Order failed.', 'error');
      }
    } catch (err) {
      console.error('Order error:', err);
      showToast('Server error. Check console.', 'error');
    }
  };

  const total = cart.reduce((sum, c) => sum + (parseFloat(c.price.replace('$', '')) * c.qty), 0).toFixed(2);

  useEffect(() => {
    const checkHash = () => {
      if (location.hash === '#cart') {
        setTimeout(viewCart, 300);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [location.hash]);

  // Menu items
  const menuItems = [
    { 
      category: 'Coffees', 
      items: [
        { name: 'Espresso', price: '$3.00', desc: 'Strong and bold shot of coffee.', image: '/images/espresso.jpg' },
        { name: 'Americano', price: '$3.50', desc: 'Espresso with hot water.', image: '/images/americano.jpg' },
        { name: 'Latte', price: '$4.50', desc: 'Espresso with steamed milk.', image: '/images/latte.jpg' },
        { name: 'Cappuccino', price: '$4.00', desc: 'Espresso with foamy milk.', image: '/images/cappuccino.jpg' }
      ]
    },
    { 
      category: 'Pastries', 
      items: [
        { name: 'Croissant', price: '$2.50', desc: 'Flaky buttery pastry.', image: '/images/croissant.jpg' },
        { name: 'Muffin', price: '$3.00', desc: 'Fresh baked with blueberries.', image: '/images/muffin.jpg' },
        { name: 'Scone', price: '$2.75', desc: 'Classic with clotted cream.', image: '/images/scone.jpg' },
        { name: 'Danish', price: '$3.25', desc: 'Sweet fruit-filled pastry.', image: '/images/danish.jpg' }
      ]
    }
  ];

  return (
    <>
      <section className="hero" style={{
        background: `linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1677197369462-f4e2102cf1b1?w=500&auto=format&fit=crop&q=60') center/cover`
      }}>
        <Container className="text-center text-white d-flex flex-column justify-content-center min-vh-100">
          <h1 className="display-4 fw-bold">Our Menu & Reservations</h1>
          <p className="lead">Delicious brews, freshly served — reserve your table today</p>
        </Container>
      </section>

      {/* Menu Display */}
      <section className="py-5">
        <Container>
          <h2 className="text-center fw-bold mb-5">Our Menu</h2>
          {menuItems.map((category, idx) => (
            <div key={idx} className="mb-5">
              <h3 className="text-center fw-bold mb-4">{category.category}</h3>
              <Row>
                {category.items.map((item, itemIdx) => (
                  <Col md={3} key={itemIdx} className="mb-4">
                    <Card className="h-100 shadow-sm">
                      <Card.Img variant="top" src={item.image} style={{ height: '150px', objectFit: 'cover' }} alt={item.name} />
                      <Card.Body className="text-center">
                        <Card.Title>{item.name}</Card.Title>
                        <Card.Text className="text-muted">{item.desc}</Card.Text>
                        <ListGroup variant="flush">
                          <ListGroup.Item className="bg-warning text-dark fw-bold text-center">{item.price}</ListGroup.Item>
                        </ListGroup>
                        <Button variant="warning" className="w-100 mt-2" onClick={() => addToCart(item)}>
                          Add to Cart
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          ))}
          {/* View Cart Button */}
          {cart.length > 0 && (
            <div className="text-center mt-4">
              <Button variant="warning" size="lg" onClick={viewCart}>
                View Cart ({cart.length} items) - Total ${total}
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* Cart & Order Modal */}
      <Modal show={showCartModal} onHide={() => setShowCartModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Your Cart & Order ({cart.length} items)</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {cart.length === 0 ? (
            <Alert variant="info">Your cart is empty. Add items from the menu!</Alert>
          ) : (
            <>
              {/* Cart Summary Table */}
              <h5>Cart Items</h5>
              <Table striped bordered hover size="sm">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Subtotal</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.name}</td>
                      <td>{item.qty}</td>
                      <td>{item.price}</td>
                      <td>${(parseFloat(item.price.replace('$', '')) * item.qty).toFixed(2)}</td>
                      <td>
                        <Button variant="outline-danger" size="sm" onClick={() => removeFromCart(item.name)}>
                          Remove
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              <div className="text-end fw-bold fs-4 mb-3">Total: ${total}</div>

              {/* Order Form */}
              <h5>Place Order</h5>
              <Form onSubmit={placeOrder}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control 
                    type="text" 
                    value={orderForm.customer_name} 
                    onChange={(e) => setOrderForm({...orderForm, customer_name: e.target.value})} 
                    required 
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control 
                    type="email" 
                    value={orderForm.customer_email} 
                    onChange={(e) => setOrderForm({...orderForm, customer_email: e.target.value})} 
                    required 
                  />
                </Form.Group>
                <Button type="submit" variant="warning" className="w-100">
                  Place Order - Total ${total}
                </Button>
              </Form>
            </>
          )}
        </Modal.Body>
      </Modal>

      {/* Existing Reservation Form */}
      <section className="py-5 bg-light">
        <Container>
          <div className="card shadow-lg border-0 rounded-3 overflow-hidden">
            <Row className="g-0">
              <Col md={6}>
                <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80" className="img-fluid h-100 w-100" style={{ objectFit: 'cover' }} alt="Cafe Menu" />
              </Col>
              <Col md={6} className="d-flex align-items-center p-4">
                <div className="w-100">
                  <h2 className="fw-bold text-brown mb-3 text-center">Reserve a Table</h2>
                  <Form onSubmit={handleReserve} className="row g-3">
                    <Col md={6}>
                      <Form.Control type="text" placeholder="Full Name" value={formData.full_name} onChange={(e) => setFormData({...formData, full_name: e.target.value})} required />
                    </Col>
                    <Col md={6}>
                      <Form.Control type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                    </Col>
                    <Col md={6}>
                      <Form.Control type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
                    </Col>
                    <Col md={6}>
                      <Form.Control type="time" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} required />
                    </Col>
                    <Col xs={12}>
                      <Form.Control type="number" placeholder="Number of Guests" value={formData.guests} onChange={(e) => setFormData({...formData, guests: parseInt(e.target.value) || 1})} min={1} max={20} required />
                    </Col>
                    <Col xs={12} className="text-center">
                      <Button type="submit" variant="warning" size="lg" className="w-100">Book Now</Button>
                    </Col>
                  </Form>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Menu;