import React from 'react'
import { Container, Row, Col, Form, FormGroup } from 'reactstrap';
import CommonSection from '../components/ui/CommonSection';
import Helmet from '../components/helmet/Helmet';
import '../styles/checkout.css'
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';


const Checkout = () => {

  const totalQty = useSelector(state => state.cart.totalQuantity)
  const totalAmount = useSelector(state => state.cart.totalAmount)


  return (
    <Helmet title='Checkout'>
      <CommonSection title='Checkout' />
      <section>
        <Container>
          <Row>
            <Col lg='8'>
              <h6 className='fw-bold mb-4'>Billing Information</h6>
              <Form className='billing_form'>
                <FormGroup className="form_group">
                  <input type="text" placeholder='Enter Your Name' />
                </FormGroup>

                <FormGroup className="form_group">
                  <input type="email" placeholder='Enter Your Email' />
                </FormGroup>

                <FormGroup className="form_group">
                  <input type="number" placeholder='Enter Your Number' />
                </FormGroup>

                <FormGroup className="form_group">
                  <input type="text" placeholder='Street Address' />
                </FormGroup>

                <FormGroup className="form_group">
                  <input type="text" placeholder='City ' />
                </FormGroup>

              </Form>
              <FormGroup className="form_group">
                <input type="text" placeholder='State ' />
              </FormGroup>

              <FormGroup className="form_group">
                <input type="number" placeholder='Postal Code ' />
              </FormGroup>

            </Col>

            <Col lg='4'>
              <div className='checkout_cart'>
                <h6>Total Qty : <span> {totalQty} items</span></h6>
                <h6>SubTotal : <span> ₹ {totalAmount}</span></h6>
                <h6><span> Shipping : <br />
                  Free Shipping</span> <span>₹ 0</span></h6>

                <hr />
                <h4>Total Cost : <span>₹{totalAmount}</span></h4>
                <motion.button whileTap={{ scale: 1.1 }} className="buy_btn auth_btn w-100">Place An Order</motion.button>
              </div>
            </Col>

          </Row>
        </Container>
      </section>

    </Helmet>
  )
}

export default Checkout;