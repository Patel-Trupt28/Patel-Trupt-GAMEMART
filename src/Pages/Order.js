import React, { useContext } from 'react';
import { CartContext } from '../CartContext';
import './Order.css';

const Order = () => {
  const { orders, cancelOrder } = useContext(CartContext);

  return (
    <div className="order-container">
      <h1>Your Orders</h1>
      {orders.length === 0 ? (
        <p className="empty-orders">You haven't placed any orders yet.</p>
      ) : (
        <div className="order-history">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <h2>Order #{order.orderNumber}</h2>
                  <p>Order Date: {order.orderDate}</p>
                  <p>Delivery Date: {order.deliveryDate}</p>
                  <p>Status: <span className="status-processing">{order.status}</span></p>
                </div>
                <div className="order-total">
                  <p>Total: ₹{order.totalPrice}</p>
                </div>
              </div>
              <div className="order-items">
                <h3>Items:</h3>
                <ul>
                  {order.items.map((item) => (
                    <li key={item.id} className="order-item">
                      <img src={item.img} alt={item.title} className="order-item-img" />
                      <span className="item-name">{item.title}</span>
                      <span className="item-price">₹{item.price} x {item.quantity}</span>
                      <span className="item-subtotal">₹{item.price * item.quantity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="order-actions">
                <button className="cancel-order-btn" onClick={() => cancelOrder(order.id)}>
                  Cancel Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Order;
