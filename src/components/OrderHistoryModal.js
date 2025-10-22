import { useState } from 'react';
import { Modal, Button, Table, Alert } from 'react-bootstrap';
import axios from 'axios';
import { showToast } from '../utils/Toast';

const OrderHistoryModal = ({ show, onHide, orders, refreshOrders }) => {
  const [loading, setLoading] = useState(false);

  const deleteOrder = async (id) => {
    if (!window.confirm('Delete this order?')) return;
    setLoading(true);
    try {
      await axios.post('http://localhost/brew_haven/delete_order.php', { id }, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });
      showToast('Order deleted!');
      refreshOrders();
    } catch (err) {
      showToast('Error deleting order.', 'error');
    }
    setLoading(false);
  };

  const clearAll = async () => {
    if (!window.confirm('Clear all history?')) return;
    setLoading(true);
    try {
      await axios.post('http://localhost/brew_haven/clear_orders.php', {}, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });
      showToast('History cleared!');
      refreshOrders();
    } catch (err) {
      showToast('Error clearing history.', 'error');
    }
    setLoading(false);
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Order History</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {orders.length === 0 ? (
          <Alert variant="info">No orders yet.</Alert>
        ) : (
          <>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer_name} ({order.customer_email})</td>
                    <td>
                      <ul style={{ margin: 0 }}>
                        {order.items.map((item, idx) => (
                          <li key={idx}>{item.name} x{item.qty} - {item.price}</li>
                        ))}
                      </ul>
                    </td>
                    <td>${order.total}</td>
                    <td>{new Date(order.created_at).toLocaleString()}</td>
                    <td>
                      <Button variant="danger" size="sm" onClick={() => deleteOrder(order.id)} disabled={loading}>
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            {orders.length > 0 && (
              <Button variant="warning" onClick={clearAll} disabled={loading} className="w-100">
                {loading ? 'Clearing...' : 'Clear All History'}
              </Button>
            )}
          </>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default OrderHistoryModal;