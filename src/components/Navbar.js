import { Navbar as BsNavbar, Nav, Container } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ orders, fetchOrders, showHistory, setShowHistory, loadingOrders }) => {
  const location = useLocation();
  return (
    <BsNavbar bg="dark" variant="dark" expand="lg" fixed="top" className="py-2">
      <Container>
        <BsNavbar.Brand as={Link} to="/">
          <i className="fas fa-coffee me-2"></i>Brew Haven
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Nav.Link>
            <Nav.Link as={Link} to="/about" className={location.pathname === '/about' ? 'active' : ''}>About Us</Nav.Link>
            <Nav.Link as={Link} to="/menu" className={location.pathname === '/menu' ? 'active' : ''}>Menu</Nav.Link>
            <Nav.Link as={Link} to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Nav.Link>
            {/* Cart Icon */}
            <Nav.Link as={Link} to="/menu#cart" className="text-warning">
              <i className="fas fa-shopping-cart me-1"></i>Cart
            </Nav.Link>
            {/* History Icon with Loading */}
            <Nav.Link onClick={() => setShowHistory(true)} className="text-warning">
              <i className="fas fa-history me-1"></i>History {loadingOrders ? '(Loading...)' : `(${orders.length})`}
            </Nav.Link>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;