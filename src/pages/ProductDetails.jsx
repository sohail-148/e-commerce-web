import React, { useState, useRef, useEffect } from 'react';
import { Container, Row, Col } from 'reactstrap';
import { useParams } from 'react-router-dom';
import Helmet from '../components/helmet/Helmet';
import CommonSection from '../components/ui/CommonSection';
import '../styles/product-details.css';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ProductsList from '../components/ui/ProductsList';
import { useDispatch } from 'react-redux';
import { cartActions } from '../redux/slices/cartSlice';
import { toast } from 'react-toastify';
import useGetData from '../custom-hooks/useGetData';
import { db } from '../firebase.config';
import { doc, getDoc } from 'firebase/firestore';

const ProductDetails = () => {
  const [product, setProduct] = useState({});
  const { data: products } = useGetData('products'); // fixed: correct object destructuring
  const [rating, setRating] = useState(null);
  const [tab, setTab] = useState('desc');
  const { id } = useParams();
  const reviewUser = useRef('');
  const reviewMsg = useRef('');
  const dispatch = useDispatch();

  useEffect(() => {
    const getProduct = async () => {
      const docRef = doc(db, 'products', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProduct(docSnap.data());
      } else {
        console.log('No product found');
      }
    };
    getProduct();
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product]);

  const { imgURL, productName, title, price, shortDesc, description, category } = product;
  const displayName = productName || title;

  // filter related products by same category, exclude current
  const relatedProducts = products.filter(
    (item) => item.category === category && item.id !== id
  );

  const addToCart = () => {
    // fixed: variables now destructured before use
    dispatch(
      cartActions.addItems({
        id,
        imgURL,
        productName: displayName,
        price,
      })
    );
    toast.success('Product Added Successfully');
  };

  const submitHandler = (e) => {
    e.preventDefault();
    const reviewObj = {
      userName: reviewUser.current.value,
      text: reviewMsg.current.value,
      rating,
    };
    console.log(reviewObj);
    toast.success('Review Submitted Successfully');
  };

  if (!product || Object.keys(product).length === 0) {
    return <div className="text-center py-5">Loading...</div>;
  }

  return (
    <Helmet title={displayName}>
      <CommonSection title={displayName} />
      <section className="pt-0">
        <Container>
          <Row>
            <Col lg="6">
              <img src={imgURL} alt={displayName} />
            </Col>
            <Col lg="6">
              <div className="product_details">
                <p className="cat">{category}</p>
                <h2>{displayName}</h2>
                <div className="product_rating mb-4">
                  <span>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-half-line"></i>
                  </span>
                </div>
                <span className="product_price">₹ {price}</span>
                <p className="mt-3">{shortDesc}</p>
                <motion.button
                  whileTap={{ scale: 1.2 }}
                  className="buy_btn"
                  onClick={addToCart}
                >
                  <Link to="/cart">Add To Cart</Link>
                </motion.button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>
            <Col lg="12">
              <div className="tab_wrapper d-flex align-items-center gap-5">
                <h6
                  className={tab === 'desc' ? 'active_tab' : ''}
                  onClick={() => setTab('desc')}
                >
                  Description
                </h6>
                <h6
                  className={tab === 'rev' ? 'active_tab' : ''}
                  onClick={() => setTab('rev')}
                >
                  Reviews
                </h6>
              </div>

              {tab === 'desc' ? (
                <div className="tab_content mt-4">
                  <p>{description}</p>
                </div>
              ) : (
                <div className="tab_review mt-4">
                  <div className="review_form">
                    <h4>Add Your Review</h4>
                    <form onSubmit={submitHandler}>
                      <div className="form_group">
                        <input
                          type="text"
                          placeholder="Enter Name"
                          ref={reviewUser}
                          required
                        />
                      </div>
                      <div className="form_group d-flex align-items-center gap-3">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <motion.span
                            key={star}
                            whileTap={{ scale: 1.2 }}
                            onClick={() => setRating(star)}
                            style={{ cursor: 'pointer', color: rating >= star ? '#ffa500' : '#ccc' }}
                          >
                            <i className="ri-star-fill"></i>
                          </motion.span>
                        ))}
                      </div>
                      <div className="form_group">
                        <textarea
                          placeholder="Enter Review"
                          rows="4"
                          ref={reviewMsg}
                          required
                        />
                      </div>
                      <button className="buy_btn" type="submit">
                        Submit Review
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </Col>

            {relatedProducts.length > 0 && (
              <>
                <Col lg="12" className="mt-5">
                  <h2 className="related_title">You Might Also Like</h2>
                </Col>
                <ProductsList data={relatedProducts} />
              </>
            )}
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default ProductDetails;
