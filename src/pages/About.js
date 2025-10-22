import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import axios from 'axios';
import { showToast } from '../utils/Toast';

const About = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleFeedback = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/feedback.php', formData);
      showToast('Thank you for your feedback!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      showToast('Error submitting feedback.', 'error');
    }
  };

  return (
    <>
      <section className="hero" style={{ 
        background: `linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1350&q=80') center/cover`,
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'white' 
      }}>
        <Container>
          <h1 className="display-4 fw-bold">About Brew Haven</h1>
          <p className="lead">Where passion meets perfection in every cup</p>
        </Container>
      </section>

      <section className="py-5 bg-light">
        <Container>
          <Card className="shadow-lg border-0 rounded-3 overflow-hidden">
            <Row className="g-0">
              <Col md={6}>
                <img 
                  src="https://images.unsplash.com/photo-1612718115531-5ad1507faaf4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNvZmZlZSUyMHBob3RvZ3JhcGh5fGVufDB8fDB8fHww" 
                  className="img-fluid h-100 w-100" style={{ objectFit: 'cover' }} alt="Coffee Feedback" 
                />
              </Col>
              <Col md={6} className="d-flex align-items-center p-4">
                <div className="w-100">
                  <h2 className="fw-bold text-brown mb-3 text-center">We Value Your Feedback</h2>
                  <Form onSubmit={handleFeedback} className="row g-3">
                    <Col md={6}>
                      <Form.Control 
                        type="text" 
                        placeholder="Name" 
                        value={formData.name} 
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                        required 
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Control 
                        type="email" 
                        placeholder="Email" 
                        value={formData.email} 
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                        required 
                      />
                    </Col>
                    <Col xs={12}>
                      <Form.Control 
                        as="textarea" 
                        rows={4} 
                        placeholder="Your Feedback" 
                        value={formData.message} 
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })} 
                        required 
                      />
                    </Col>
                    <Col xs={12} className="text-center">
                      <Button type="submit" variant="warning" size="lg" className="w-100">Submit Feedback</Button>
                    </Col>
                  </Form>
                </div>
              </Col>
            </Row>
          </Card>
        </Container>
      </section>
    </>
  );
};

export default About;