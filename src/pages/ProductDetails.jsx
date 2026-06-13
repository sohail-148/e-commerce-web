// import React, { useState, useRef, useEffect } from 'react'
// import { Container, Row, Col } from 'reactstrap'
// // import products from '../assets/data/products'
// import { useParams } from 'react-router-dom'
// import Helmet from '../components/helmet/Helmet'
// import CommonSection from '../components/ui/CommonSection'
// import '../styles/product-details.css'
// import { motion } from 'framer-motion'
// import { Link } from 'react-router-dom'
// import ProductsList from '../components/ui/ProductsList'
// import { useDispatch } from 'react-redux'
// import { cartActions } from '../redux/slices/cartSlice'
// import { toast } from 'react-toastify'
// import useGetData from '../custom-hooks/useGetData'
// import { db } from '../firebase.config'
// import { doc, getDoc } from 'firebase/firestore'


// const ProductDetails = () => {

//   const [product, setProduct] = useState({});
//   const {data : products} = useGetData('products');
//   const [rating, setRating] = useState(null);
//   const [tab, setTab] = useState('desc')
//   const { id } = useParams();
//   const reviewUser = useRef('');
//   const reviewMsg = useRef('');
//   const dispatch = useDispatch();

//   // const product = products.find(item => item.id === id);

//   const docRef = doc(db, 'products', id);
//   useEffect(() => {
//     const getProduct = async () => {
//       const docSnap = await getDoc(docRef);
//       if (docSnap.exists()) {
//         setProduct(docSnap.data());

//       }
//       else {
//         console.log('no product')
//       }
//     }
//     getProduct();
//   }, [])
//   const { imgURL,
//     productName,
//     price,
//     // avgRating,
//     // reviews,
//     shortDesc,
//     description,
//     category,
//   } = product;

//   const relatedProducts = products.filter(item => item.category);


//   const submitHandler = (e) => {
//     e.preventDefault();
//     const reviewUserName = reviewUser.current.value;
//     const reviewUserMsg = reviewMsg.current.value;
//     //  console.log(reviewUserName,reviewUserMsg,rating);

//     const reviewObj = {
//       userName: reviewUserName,
//       text: reviewUserMsg,
//       rating: rating
//     }

//     console.log(reviewObj);
//     toast.success("Review Submitted Successfully");
//   }
//   const addToCart = () => {
//     dispatch(cartActions.addItems({
//       id, imgURL, productName, price,
//     }));
//     toast.success('Product Added Successfully');
//   }
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [product]);

//   return (

//     <Helmet title={productName}>
//       <CommonSection title={productName} />
//       <section className='pt-0'>
//         <Container>
//           <Row>
//             <Col lg='6'>
//               <img src={imgURL} alt="Img Not Found" /></Col>

//             <Col lg='6'>
//               <div className="product_details">
//                 <p className='cat'>{category}</p>
//                 <h2> {productName} </h2>
//                 <div className="product_rating mb-4">
//                   <div>
//                     <span>
//                       <i class="ri-star-fill"></i>
//                       <i class="ri-star-fill"></i>
//                       <i class="ri-star-fill"></i>
//                       <i class="ri-star-fill"></i>
//                       <i class="ri-star-half-line"></i>
//                     </span>
//                   </div>
//                   {/* <p>({avgRating} Ratings) </p> */}
//                 </div>
//                 <span className='product_price'>₹ {price}</span>
//                 <p className='mt-3'>{shortDesc}</p>

//                 {/* <button className='buy_btn'>
//                 Buy Now
//               </button> */}
//                 <motion.button whileTap={{ scale: 1.2 }} className='buy_btn' onClick={addToCart}>
//                   <Link to='/cart'>
//                     Add To Cart
//                   </Link>
//                 </motion.button>
//               </div>
//             </Col>
//           </Row>
//         </Container>
//       </section>

//       <section>
//         <Container>
//           <Row>
//             <Col lg='12'>
//               <div className="tab_wrapper d-flex align-items-center gap-5">

//                 <h6 className={`${tab === 'desc' ? 'active_tab' : ''}`} onClick={() => setTab('desc')}>Description </h6>

//                 <h6 className={`${tab === 'rev' ? 'active_tab' : ''}`}
//                   onClick={() => setTab('rev')}>
//                     {/* Reviews ({reviews.length}) */}
//                      </h6>
//               </div>
//               {
//                 tab === 'desc' ? <div className="tab_content mt-4">
//                   <p>{description}</p>
//                 </div> : <div className="tab_review mt-4">
//                   <div className="review_wrapper">
//                     {/* <ul>
//                       {reviews.map((item, index) => (
//                         <li key={index} className='mb-4'>
//                           <h6> Sohail Shaikh</h6>

//                           <span>
//                             {item.rating}
//                           </span>
//                           <p>{item.text}</p>
//                         </li>
//                       ))
//                       }
//                     </ul> */}

//                     <div className="review_form">
//                       <h4>Add Your Reviews</h4>
//                       <form action="" onSubmit={submitHandler}>
//                         <div className="form_group">
//                           <input type="text" placeholder='Enter Name' ref={reviewUser} required />
//                         </div>

//                         <div className="form_group d-flex align-item-center gap-6">
//                           <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(2)}><i class="ri-star-fill"></i></motion.span>
//                           <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(3)}><i class="ri-star-fill"></i></motion.span>
//                           <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(1)}><i class="ri-star-fill"></i></motion.span>
//                           <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(4)}><i class="ri-star-fill"></i></motion.span>
//                           <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(5)}><i class="ri-star-fill"></i></motion.span>
//                         </div>
//                         <div className="form_group">

//                           <textarea type="text" placeholder='Enter Review' rows='4' ref={reviewMsg} required />
//                         </div>
//                         <button className='buy_btn' type='submit'>Submit Review</button>
//                       </form>
//                     </div>
//                   </div>
//                 </div>
//               }
//             </Col>

//             <Col lg='12' className='mt-5'>
//               <h2 className="related_title" >
//                 You Might Also Like
//               </h2>
//             </Col>
//             <ProductsList data={relatedProducts} />
//           </Row>
//         </Container>
//       </section>
//     </Helmet>
//   );
// }

// export default ProductDetails


// original
import React, { useState, useRef, useEffect } from 'react';
import { Container, Row, Col } from 'reactstrap';
import { useParams } from 'react-router-dom';
import Helmet from '../components/helmet/Helmet';
import products from '../assets/data/products'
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
  const [product, setProduct] = useGetData({});
  const [data , products] = useGetData('products');
  const [rating, setRating] = useState(null);
  const [tab, setTab] = useState('desc');
  const { id } = useParams();
  const reviewUser = useRef('');
  const reviewMsg = useRef('');
  const dispatch = useDispatch();

  const docRef = doc(db, 'products', id);
  useEffect(() => {
    const getProduct = async () => {
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProduct(docSnap.data());
      } else {
        console.log('No product found');
      }
    };
    getProduct();
  }, []);

  // Filter related products
  const relatedProducts = products.filter(item => item.category === product.category && item.id !== id);

  const submitHandler = (e) => {
    e.preventDefault();
    const reviewUserName = reviewUser.current.value;
    const reviewUserMsg = reviewMsg.current.value;

    const reviewObj = {
      userName: reviewUserName,
      text: reviewUserMsg,
      rating: rating,
    };

    // Handle review submission logic here
    console.log(reviewObj);
    toast.success("Review Submitted Successfully");
  };

  const addToCart = () => {
    dispatch(cartActions.addItems({
      id, imgURL, productName, price,
    }));
    toast.success('Product Added Successfully');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product]);

  if (!product || !products) {
    return <div>Loading...</div>;
  }

  const { imgURL, productName, price, shortDesc, description, category } = product;

  return (
    <Helmet title={productName}>
      <CommonSection title={productName} />
      <section className="pt-0">
        <Container>
          <Row>
            <Col lg="6">
              <img src={imgURL} alt="Img Not Found" />
            </Col>
            <Col lg="6">
              <div className="product_details">
                <p className="cat">{category}</p>
                <h2>{productName}</h2>
                <div className="product_rating mb-4">
                  <div>
                    <span>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-half-line"></i>
                    </span>
                  </div>
                </div>
                <span className="product_price">₹ {price}</span>
                <p className="mt-3">{shortDesc}</p>
                <motion.button whileTap={{ scale: 1.2 }} className="buy_btn" onClick={addToCart}>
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
                <h6 className={`${tab === 'desc' ? 'active_tab' : ''}`} onClick={() => setTab('desc')}>
                  Description
                </h6>
              </div>
              {tab === 'desc' ? (
                <div className="tab_content mt-4">
                  <p>{description}</p>
                </div>
              ) : (
                <div className="tab_review mt-4">
                  <div className="review_wrapper">
                    <div className="review_form">
                      <h4>Add Your Reviews</h4>
                      <form onSubmit={submitHandler}>
                        <div className="form_group">
                          <input type="text" placeholder="Enter Name" ref={reviewUser} required />
                        </div>
                        <div className="form_group d-flex align-item-center gap-6">
                          <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(1)}>
                            <i className="ri-star-fill"></i>
                          </motion.span>
                          <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(2)}>
                            <i className="ri-star-fill"></i>
                          </motion.span>
                          <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(3)}>
                            <i className="ri-star-fill"></i>
                          </motion.span>
                          <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(4)}>
                            <i className="ri-star-fill"></i>
                          </motion.span>
                          <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(5)}>
                            <i className="ri-star-fill"></i>
                          </motion.span>
                        </div>
                        <div className="form_group">
                          <textarea type="text" placeholder="Enter Review" rows="4" ref={reviewMsg} required />
                        </div>
                        <button className="buy_btn" type="submit">
                          Submit Review
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              )}
            </Col>

            <Col lg="12" className="mt-5">
              <h2 className="related_title">You Might Also Like</h2>
            </Col>
            <ProductsList data={relatedProducts} />
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default ProductDetails;

