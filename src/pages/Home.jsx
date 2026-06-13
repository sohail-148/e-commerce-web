import React, { useState, useEffect } from 'react'
import '../../src/styles/home.css'
import Helmet from '../components/helmet/Helmet';
import { Container, Row, Col } from 'reactstrap';
import heroImg from '../assets/images/hero-img.png'
import tvImg from '../assets/images/tv-1.png'
import counterImg from '../assets/images/counter-timer-img.png'
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Services from '../services/Services';
import ProductsList from '../components/ui/ProductsList';
// import products from '../assets/data/products';
import Clock from '../components/ui/Clock';
import { Carousel } from 'react-bootstrap';
import useGetData from '../custom-hooks/useGetData';

const Home = () => {
  const { data: products, loading } = useGetData("products");


  const [trendingProducts, setTrendingProducts] = useState([]);
  const [bestSellingProducts, setBestSellingProducts] = useState([]);
  const [mobileProducts, setMobileProducts] = useState([]);
  const [wirelessProducts, setwirelessProducts] = useState([]);

  const [wacthes, setWacthes] = useState([]);

  const year = new Date().getFullYear();

  useEffect(() => {
    const filteredProducts = products.filter(
      (item) => item.category === 'chair'
    );
    const bestSellingProducts = products.filter(
      (item) => item.category === 'sofa'
    );
    const filteredMobileProducts = products.filter(
      (item) => item.category === 'mobile'
    );
    const filteredwirelessProducts = products.filter(
      (item) => item.category === 'wireless'
    );

    const filteredwacthes = products.filter(
      (item) => item.category === 'watch'
    );

    setTrendingProducts(filteredProducts)
    setBestSellingProducts(bestSellingProducts)
    setMobileProducts(filteredMobileProducts)
    setwirelessProducts(filteredwirelessProducts)
    setWacthes(filteredwacthes)
  }, [products]);

  return (
    <Helmet title={"Home"}>

      <Carousel>
        <Carousel.Item interval={2000}>
          <section className='hero_section'>
            <Container>
              <Row>
                <Col lg="6" md="6">
                  <div className="hero_content">
                    <p className='hero_subtitle'>
                      Trending Product in {year}
                    </p>
                    <h2>
                      Make Your Interior more attractive and Modern.
                    </h2>
                    <p>
                      From timeless classics to modern must-haves, our collection is designed to fit every style and budget!
                    </p>
                    <motion.button whileTap={{ scale: 1.2 }} className='buy_btn'><Link to='/shop'>
                      SHOP NOW</Link></motion.button>
                  </div>
                </Col>

                <Col lg="6" md="6">
                  <div className="hero_img">
                    <img src={heroImg} alt="img Not Found" />
                  </div>
                </Col>
              </Row>
            </Container>
          </section>
        </Carousel.Item>

        <Carousel.Item>
          <section className='hero_section-2'>
            <Container>
              <Row>
                <Col lg="6" md="6">
                  <div className="hero_content">
                    <p className='hero_subtitle'>
                      Best Deals for {year}
                    </p>
                    <h2>
                      Transform Your Living Space with Elegance.
                    </h2>
                    <p>
                      Discover premium designs that elevate your home with comfort and style. A perfect blend of luxury and functionality awaits you!
                    </p>
                    <motion.button whileTap={{ scale: 1.2 }} className='buy_btn'><Link to='/shop'>
                      SHOP NOW</Link></motion.button>
                  </div>
                </Col>

                <Col lg="6" md="6">
                  <div className="hero_img">
                    <img src={tvImg} alt="img Not Found" />
                  </div>
                </Col>
              </Row>
            </Container>
          </section>
        </Carousel.Item>
      </Carousel>

      <Services />

      <section className='trending_products'>
        <Container>
          <Row>
            <Col className='text-center' lg='12'>
              <h2 className="section_title">
                Trending Products
              </h2>
            </Col>
            {loading ? <h5 className='fw-bold'>Loading....</h5> :
              <ProductsList data={trendingProducts} />
            }
          </Row>
        </Container>
      </section>


      <section className='best_sells'>
        <Container>
          <Row>
            <Col className='text-center' lg='12'>
              <h2 className="section_title" >
                Best Selling Products
              </h2>
            </Col>
            {loading ? <h5 className='fw-bold'>Loading....</h5> :
              <ProductsList data={bestSellingProducts} />
            }
          </Row>
        </Container>
      </section>

      <section className='timer_count'>
        <Container>
          <Row>
            <Col lg='6' md='6'>
              <div className='clock_top-content'>
                <h4 className='text-white fs-6 mb-2'>Limited Offers</h4>
                <h3 className='text-white fs-5 mb-3'>Quality Arm Chair</h3>
              </div>
              <Clock />
              <motion.button whileTap={{ scale: 1.2 }} className='buy_btn store_btn'><Link to='/shop'> Visit Store </Link> </motion.button>
            </Col>
            <Col lg='6' md='6' className='text-end'>
              <img src={counterImg} alt="Img Not Found" /> </Col>
          </Row>
        </Container>
      </section>

      <section className='new_arrivals'>
        <Container>
          <Row>
            <Col className='text-center' lg='12'>
              <h2 className="section_title" >
                New Arrivals
              </h2>
            </Col>

            {loading ? <h5 className='fw-bold'>Loading....</h5> :
              <ProductsList data={mobileProducts} />}

            {loading ? <h5 className='fw-bold'>Loading....</h5> :
              <ProductsList data={wirelessProducts} />
            }
          </Row>
        </Container>
      </section>

      <section className='popular_products'>
        <Container>
          <Row>
            <Col className='text-center' lg='12'>
              <h2 className="section_title" >
                Popular
              </h2>
            </Col>
            {loading ? <h5 className='fw-bold'>Loading....</h5> :
              <ProductsList data={wacthes} />
            }
          </Row>
        </Container>
      </section>

    </Helmet>
  )
}

export default Home; 