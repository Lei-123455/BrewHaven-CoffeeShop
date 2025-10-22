import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import axios from 'axios';
import { showToast } from '../utils/Toast';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleContact = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/send_message.php', formData);
      showToast('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      showToast('Error sending message.', 'error');
    }
  };

  return (
    <>
      <section className="hero" style={{ 
        background: `linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1350&q=80') center/cover`,
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'white' 
      }}>
        <Container>
          <h1 className="display-4 fw-bold">Get in Touch</h1>
          <p className="lead">We’d love to hear from you — let’s stay connected</p>
        </Container>
      </section>

      <section className="py-5 bg-light">
        <Container>
          <Card className="shadow-lg border-0 rounded-3 overflow-hidden">
            <Row className="g-0">
              <Col md={6}>
                <img 
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80" 
                  className="img-fluid h-100 w-100" style={{ objectFit: 'cover' }} alt="Contact Coffee" 
                />
              </Col>
              <Col md={6} className="d-flex align-items-center p-4">
                <div className="w-100">
                  <h2 className="fw-bold text-brown mb-3 text-center">Send Us a Message</h2>
                  <Form onSubmit={handleContact} className="row g-3">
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
                        type="text" 
                        placeholder="Subject" 
                        value={formData.subject} 
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })} 
                        required 
                      />
                    </Col>
                    <Col xs={12}>
                      <Form.Control 
                        as="textarea" 
                        rows={4} 
                        placeholder="Message" 
                        value={formData.message} 
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })} 
                        required 
                      />
                    </Col>
                    <Col xs={12} className="text-center">
                      <Button type="submit" variant="warning" size="lg" className="w-100">Send Message</Button>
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

export default Contact;