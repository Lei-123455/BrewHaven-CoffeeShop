import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Carousel } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { showToast } from '../utils/Toast';

const Home = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/subscribe.php', { email });
      showToast('Subscribed successfully!');
      setEmail('');
    } catch (error) {
      showToast('Error subscribing. Try again.', 'error');
    }
  };

  return (
    <>
      <section className="hero" style={{ 
        backgroundImage: `url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1350&q=80')`,
        backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '100vh', 
        display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'white' 
      }}>
        <Container>
          <h1 className="display-4 fw-bold">Welcome to <span className="text-warning">Brew Haven</span></h1>
          <p className="lead">Where every cup tells a story and every sip brings joy</p>
          <Button as={Link} to="/menu" variant="warning" size="lg" className="px-4">View Our Menu</Button>
        </Container>
      </section>

      {/* Featured Brews Section */}
      <section className="py-5">
        <Container>
          <h2 className="text-center fw-bold mb-4">Featured Brews</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Img variant="top" src="/images/espresso.jpg" alt="Espresso" style={{ height: '200px', objectFit: 'cover' }} />
                <Card.Body className="text-center">
                  <Card.Title>Espresso</Card.Title>
                  <Card.Text className="text-muted">Intense and bold—your morning kickstart for $3.00.</Card.Text>
                  <Button variant="warning" as={Link} to="/menu">Add to Cart</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Img variant="top" src="/images/latte.jpg" alt="Latte" style={{ height: '200px', objectFit: 'cover' }} />
                <Card.Body className="text-center">
                  <Card.Title>Latte</Card.Title>
                  <Card.Text className="text-muted">Creamy with a hint of vanilla—$4.50 bliss.</Card.Text>
                  <Button variant="warning" as={Link} to="/menu">Add to Cart</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Img variant="top" src="/images/cappuccino.jpg" alt="Cappuccino" style={{ height: '200px', objectFit: 'cover' }} />
                <Card.Body className="text-center">
                  <Card.Title>Cappuccino</Card.Title>
                  <Card.Text className="text-muted">Foamy perfection—$4.00 classic.</Card.Text>
                  <Button variant="warning" as={Link} to="/menu">Add to Cart</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center fw-bold mb-4">What Our Guests Say</h2>
          <Row className="justify-content-center">
            <Col md={10}>
              <Carousel>
                <Carousel.Item>
                  <Alert variant="success" className="d-flex align-items-center">
                    <img src="/images/guest.png" alt="Guest 1" className="rounded-circle me-3" style={{ width: '80px', height: '80px', objectFit: 'cover', flexShrink: 0 }} />
                    <div>
                      <p className="mb-0 fst-italic">"Masarap timpla ng kape boss" — Manhattan cafe.</p>
                    </div>
                  </Alert>
                </Carousel.Item>
                <Carousel.Item>
                  <Alert variant="success" className="d-flex align-items-center">
                    <img src="/images/guest2.png" alt="Guest 2" className="rounded-circle me-3" style={{ width: '80px', height: '80px', objectFit: 'cover', flexShrink: 0 }} />
                    <div>
                      <p className="mb-0 fst-italic">"Sa bawat lagok ng aking kape, tila ba'y bumabagal ang oras, sumisilong ang diwa sa payapang tahanan ng lasa. Tunay na tagapagluto ng aliwalas sa tasa." — T.M Opera O</p>
                    </div>
                  </Alert>
                </Carousel.Item>
                <Carousel.Item>
                  <Alert variant="success" className="d-flex align-items-center">
                    <img src="/images/guest3.png" alt="Guest 3" className="rounded-circle me-3" style={{ width: '80px', height: '80px', objectFit: 'cover', flexShrink: 0 }} />
                    <div>
                      <p className="mb-0 fst-italic">"Still hungryTmT" — Oguri Cap</p>
                    </div>
                  </Alert>
                </Carousel.Item>
              </Carousel>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Quick CTA Banner */}
      <section className="py-4 bg-warning text-dark text-center">
        <Container>
          <h3 className="fw-bold mb-2">Join Our Brew Club</h3>
          <p className="mb-3">Get 10% off your first order + exclusive specials.</p>
          <Button variant="dark" size="lg" as={Link} to="/menu">Sign Up & Save</Button>
        </Container>
      </section>

      {/* Newsletter Section */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="g-0">
            <Col md={6}>
              <img 
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
                className="img-fluid h-100 w-100" style={{ objectFit: 'cover' }} alt="Coffee Beans" 
              />
            </Col>
            <Col md={6} className="d-flex align-items-center p-4">
              <div className="w-100 text-center">
                <h2 className="fw-bold text-brown mb-3">Stay Updated</h2>
                <p className="mb-4">Subscribe to our newsletter for the latest brews and offers!</p>
                <Form onSubmit={handleSubscribe} className="row g-2 justify-content-center">
                  <Col xs={8}>
                    <Form.Control 
                      type="email" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      placeholder="Enter your email" 
                      required 
                    />
                  </Col>
                  <Col xs={4}>
                    <Button type="submit" variant="warning" className="w-100">Subscribe</Button>
                  </Col>
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Home;