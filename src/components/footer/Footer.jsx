import React from 'react'
import './footer.css';
import { Link } from 'react-router-dom';
import { Col, Container, Row, ListGroup, ListGroupItem } from 'reactstrap';
import logo from '../../assets/images/eco-logo.png'

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className='footer'>
      <Container>
        <Row>
          <Col lg='4'>
            <Link to='/home' className='logolink'>
              <div className='logo'>
                <img src={logo} alt=" img not found" />
                <div>
                  <h1>ShoppingHub</h1>
                </div>
              </div>
            </Link>
            <p className="footer_text mt-4">
              "At ShoppingHub, our mission is to bring you the finest products, handpicked for quality and style, to make your shopping experience exceptional!"
            </p>

          </Col>

          <Col lg='3'>
            <div className="footer_quicklinks">
              <h4 className="quick_links-title">
                Top Categories
              </h4>
              <ListGroup className='mb-3'>

                <ListGroupItem className='ps-0 border-0'>
                  <Link to={'#'}>Mobile Phones</Link>
                </ListGroupItem>

                <ListGroupItem className='ps-0 border-0'>
                  <Link to={'#'}>Laptop</Link>
                </ListGroupItem>

                <ListGroupItem className='ps-0 border-0'>
                  <Link to={'#'}>Sofa</Link>
                </ListGroupItem>

                <ListGroupItem className='ps-0 border-0'>
                  <Link to={'#'}>Chairs</Link>
                </ListGroupItem>

              </ListGroup>
            </div>
          </Col>

          <Col lg='2'>
            <div className="footer_quicklinks">
              <h4 className="quick_links-title">
                Useful Links
              </h4>
              <ListGroup className='mb-3'>

                <ListGroupItem className='ps-0 border-0'>
                  <Link to={'/shop'}> Shop</Link>
                </ListGroupItem>

                <ListGroupItem className='ps-0 border-0'>
                  <Link to={'/cart'}>Cart</Link>
                </ListGroupItem>

                <ListGroupItem className='ps-0 border-0'>
                  <Link to={'/login'}>Login</Link>
                </ListGroupItem>

                <ListGroupItem className='ps-0 border-0'>
                  <Link to={'#'}>Privacy Policy</Link>
                </ListGroupItem>

              </ListGroup>
            </div>
          </Col>


          <Col lg='3'>
            <div className="footer_quicklinks">
              <h4 className="quick_links-title">
                Contact
              </h4>
              <ListGroup className='mb-3'>

                <ListGroupItem className='ps-0 border-0 icons d-flex align-items-center gap-2 '>
                  <Link><span><i class="ri-map-pin-2-line"></i> </span></Link>
                  <p>Deccan, Pune</p>
                </ListGroupItem>

                <ListGroupItem className='ps-0 border-0 icons d-flex align-items-center gap-2'>
                  <span className='phone'><i class="ri-phone-line"></i></span>
                  <p>+91 98344 42427</p>
                </ListGroupItem>

                <ListGroupItem className='ps-0 border-0 icons d-flex align-items-center gap-2'>
                  <Link to='#'><span><i class="ri-facebook-circle-line"></i></span></Link>
                  <p>ShoppingHub @facebook</p>                </ListGroupItem>

                <ListGroupItem className='ps-0 border-0 icons d-flex align-items-center gap-2'>
                  <Link to='#'><span><i class="ri-twitter-x-line"></i></span></Link>
                  <p>ShoppingHub @X</p>

                </ListGroupItem>
              </ListGroup>
            </div>
          </Col>
          <Col lg='12'>
            <p className="footer_copyright text-center">
              Copyright {year} <span><i class="ri-copyright-line"></i></span> ShoppingHub -Developed by Sohail Shaikh. All Rights Reserved
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer