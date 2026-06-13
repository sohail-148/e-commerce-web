import React, { useState } from 'react';
import { Container, Row, Col, Form, FormGroup } from 'reactstrap';
import CommonSection from '../components/ui/CommonSection';
import Helmet from '../components/helmet/Helmet';
import '../styles/checkout.css';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const totalQty = useSelector((state) => state.cart.totalQuantity);
  const totalAmount = useSelector((state) => state.cart.totalAmount);
  const navigate = useNavigate();

  // fixed: form fields now have state so order data is actually captured
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postalCode, setPostalCode] = useState('');

  const placeOrder = (e) => {
    e.preventDefault();

    if (!name || !email || !phone || !address || !city || !state || !postalCode) {
      toast.error('Please fill in all billing details.');
      return;
    }

    // TODO: persist order to Firestore here
    toast.success('Order placed successfully!');
    navigate('/home');
  };

  return (
    <Helmet title="Checkout">
      <CommonSection title="Checkout" />
      <section>
        <Container>
          <Row>
            <Col lg="8">
              <h6 className="fw-bold mb-4">Billing Information</h6>
              <Form className="billing_form" onSubmit={placeOrder}>
                <FormGroup className="form_group">
                  <input
                    type="text"
                    placeholder="Enter Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </FormGroup>
                <FormGroup className="form_group">
                  <input
                    type="email"
                    placeholder="Enter Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </FormGroup>
                <FormGroup className="form_group">
                  <input
                    type="tel"
                    placeholder="Enter Your Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </FormGroup>
                <FormGroup className="form_group">
                  <input
                    type="text"
                    placeholder="Street Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </FormGroup>
                <FormGroup className="form_group">
                  <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </FormGroup>
                <FormGroup className="form_group">
                  <input
                    type="text"
                    placeholder="State"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    required
                  />
                </FormGroup>
                <FormGroup className="form_group">
                  <input
                    type="number"
                    placeholder="Postal Code"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    required
                  />
                </FormGroup>

                <Col lg="4">
                  <div className="checkout_cart">
                    <h6>
                      Total Qty: <span>{totalQty} items</span>
                    </h6>
                    <h6>
                      SubTotal: <span>₹ {totalAmount}</span>
                    </h6>
                    <h6>
                      Shipping: <span>Free — ₹ 0</span>
                    </h6>
                    <hr />
                    <h4>
                      Total Cost: <span>₹ {totalAmount}</span>
                    </h4>
                    {/* fixed: button now submits the form and collects order data */}
                    <motion.button
                      whileTap={{ scale: 1.1 }}
                      type="submit"
                      className="buy_btn auth_btn w-100"
                    >
                      Place An Order
                    </motion.button>
                  </div>
                </Col>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default Checkout;
