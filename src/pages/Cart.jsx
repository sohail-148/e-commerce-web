import React from 'react'
import '../styles/cart.css'
import Helmet from '../components/helmet/Helmet'
import CommonSection from '../components/ui/CommonSection'
import { Container, Row, Col } from 'reactstrap'
import { motion } from 'framer-motion'
import { cartActions } from '../redux/slices/cartSlice'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'

const Cart = () => {
  const cartItems = useSelector(state => state.cart.cartItems);
const totalAmount = useSelector(state=>state.cart.totalAmount);
  return (
    <Helmet title='Cart'>
      <CommonSection title={'Shopping Cart'} />
      <section>
        <Container>
          <Row>
            <Col lg='9'>
              {
                cartItems.length === 0 ? <h2 className='fs-4 text-center'>No Item in the Cart</h2> :
                  <table className="table border" >
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Qty</th>
                        <th>Delete</th>
                      </tr>
                    </thead>

                    <tbody>
                      {
                        cartItems.map((item, index) => (
                          <Tr item={item} key={index} />
                        ))
                      }

                    </tbody>
                  </table>
              }

            </Col>
            <Col lg='3'>
            <div>
                <h6 className='d-flex align-items-center justify-content-between fw-bold'>SubTotal</h6>
                <span className='fs=4  fw-bold'>${totalAmount}</span>
                </div>
                <p className='fs-6 mt-2'>
                  Taxes and shipping will calculate in checkout.
                </p>
                <div>
                  <motion.button whileTap={{scale:1.2}}className=' buy_btn w-100'><Link to='/checkout'>Checkout </Link></motion.button>
                  <motion.button whileTap={{scale:1.2}}className=' buy_btn w-100'><Link to='/shop'> Continue Shopping</Link></motion.button>
                </div>
             </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

const Tr = ({ item }) => {
  const dispatch = useDispatch();
  const deleteProduct = () => {
    dispatch(cartActions.deleteItem(item.id));
  }
  return <tr>
    {/* <td><img src={item.imgUrl} alt="Img Not Found!" /></td> */}
    <td><img src={item.imgURL} alt="Img Not Found!" /></td>
    <td>{item.title}</td>
    <td>₹{item.price}</td>
    <td>{item.quantity}</td>
    <td><motion.i whileTap={{ scale: 1.2 }} onClick={deleteProduct} class='ri-delete-bin-6-line'></motion.i></td>
  </tr>
}

export default Cart;


// import React, { useEffect, useState } from "react";
// import "../styles/cart.css";
// import Helmet from "../components/helmet/Helmet";
// import CommonSection from "../components/ui/CommonSection";
// import { Container, Row, Col } from "reactstrap";
// import { motion } from "framer-motion";
// import { cartActions } from "../redux/slices/cartSlice";
// import { useSelector, useDispatch } from "react-redux";
// import { Link } from "react-router-dom";
// import useGetData from "../custom-hooks/useGetData";

// const Cart = () => {
//   const { data: products } = useGetData("products"); // Fetch all product data
//   const cartItems = useSelector((state) => state.cart.cartItems);
//   const totalAmount = useSelector((state) => state.cart.totalAmount);

//   // Map cartItems to include fetched product details
//   const [cartDetails, setCartDetails] = useState([]);

//   useEffect(() => {
//     if (products.length > 0) {
//       const detailedCartItems = cartItems.map((cartItem) => {
//         const productDetails = products.find((product) => product.id === cartItem.id);
//         return {
//           ...cartItem,
//           ...productDetails, // Merge product details with cart item
//         };
//       });
//       setCartDetails(detailedCartItems);
//     }
//   }, [products, cartItems]);

//   return (
//     <Helmet title="Cart">
//       <CommonSection title={"Shopping Cart"} />
//       <section>
//         <Container>
//           <Row>
//             <Col lg="9">
//               {cartDetails.length === 0 ? (
//                 <h2 className="fs-4 text-center">No Items in the Cart</h2>
//               ) : (
//                 <table className="table border">
//                   <thead>
//                     <tr>
//                       <th>Image</th>
//                       <th>Title</th>
//                       <th>Price</th>
//                       <th>Qty</th>
//                       <th>Delete</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {cartDetails.map((item, index) => (
//                       <Tr item={item} key={index} />
//                     ))}
//                   </tbody>
//                 </table>
//               )}
//             </Col>
//             <Col lg="3">
//               <div>
//                 <h6 className="d-flex align-items-center justify-content-between fw-bold">
//                   SubTotal
//                 </h6>
//                 <span className="fs=4 fw-bold">₹{totalAmount}</span>
//               </div>
//               <p className="fs-6 mt-2">
//                 Taxes and shipping will calculate in checkout.
//               </p>
//               <div>
//                 <motion.button
//                   whileTap={{ scale: 1.2 }}
//                   className="buy_btn w-100"
//                 >
//                   <Link to="/checkout">Checkout</Link>
//                 </motion.button>
//                 <motion.button
//                   whileTap={{ scale: 1.2 }}
//                   className="buy_btn w-100"
//                 >
//                   <Link to="/shop">Continue Shopping</Link>
//                 </motion.button>
//               </div>
//             </Col>
//           </Row>
//         </Container>
//       </section>
//     </Helmet>
//   );
// };

// const Tr = ({ item }) => {
//   const dispatch = useDispatch();
//   const deleteProduct = () => {
//     dispatch(cartActions.deleteItem(item.id));
//   };

//   return (
//     <tr>
//       <td>
//         <img src={item.imgURL || ""} alt="Img Not Found!" />
//       </td>
//       <td>{item.title  || "Product Name"}</td>
//       <td>₹{item.price}</td>
//       <td>{item.quantity}</td>
//       <td>
//         <motion.i
//           whileTap={{ scale: 1.2 }}
//           onClick={deleteProduct}
//           className="ri-delete-bin-6-line"
//         ></motion.i>
//       </td>
//     </tr>
//   );
// };

// export default Cart;




