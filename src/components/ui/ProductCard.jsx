import React from 'react'
// import productImg from '../../assets/images/arm-chair-01.jpg'
import { motion } from 'framer-motion'
import '../../styles/product-card.css'
import { Col } from 'reactstrap'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { cartActions } from '../../redux/slices/cartSlice'
import { toast } from 'react-toastify'

const ProductCard = ({ item }) => {
    const dispatch = useDispatch();
    const addToCart = () => {
        dispatch(cartActions.addItems({
            id: item.id,
            // productName: item.productName,
            title: item.title,
            price: item.price,
            // imgUrl: item.imgUrl,
            imgURL: item.imgURL,
            quantity: item.quantity,
        }));
        toast.success("Product Added Successfully!")
    }
    return (
        <Col lg='3' md='4' className='mb-2'>
            <div className='product_item'>

                <div className="product_img">
                    <Link to={`/shop/${item.id}`}>
                        <motion.img whileHover={{ scale: 0.9 }} src={item.imgURL} alt="ImageNotFound" />
                        <div className='p-2 product_info'>
                            {/* <h3 className='product_name'>
                                {item.productName}
                            </h3> */}
                            <h3 className='product_name'>
                                {item.title}
                            </h3>
                            <span className='text-center '>
                                {item.category}
                            </span>
                        </div>
                    </Link>

                    <div className="product_card-bottom d-flex align-item-center justify-content-between p-2">
                        <Link to={`/shop/${item.id}`}><span className="price">
                            ₹ {item.price}
                        </span> </Link>
                        <motion.span onClick={addToCart} whileTap={{ scale: 1.2 }}>
                            <i className="ri-add-line"></i>
                        </motion.span>
                    </div>
                </div>

            </div>
        </Col>
    );
};

export default ProductCard;