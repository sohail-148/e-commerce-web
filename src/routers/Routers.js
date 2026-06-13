import React from 'react'
import Home from '../pages/Home';
import Shop from '../pages/Shop';
import Cart from '../pages/Cart';
import ProductDetails from '../pages/ProductDetails';
import Checkout from '../pages/Checkout';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import AddProducts from '../admin/AddProducts';
import AllProducts from '../admin/AllProducts';
import DashBoard from '../admin/DashBoard';
import User from '../admin/User';

const Routers = () => {
  return <Routes>
    {/* to load page as default */}
    <Route path='/' element={<Navigate to="/home" />} />

    {/* Adding pages in routes */}
    <Route path='/home' element={<Home />} />
    <Route path='/shop' element={<Shop />} />
    <Route path='/shop/:id' element={<ProductDetails />} />
    <Route path='/cart' element={<Cart />} />
    
    <Route path='/*' element={<ProtectedRoute />}>
      <Route path='checkout' element={<Checkout />} />
      <Route path='dashboard' element={<DashBoard />} />
      <Route path='dashboard/all-products' element={<AllProducts />} />
      <Route path='dashboard/add-product' element={<AddProducts />} />
      <Route path='dashboard/user' element={<User />} />
    </Route>
    {/* <Route path='/checkout' element={<ProtectedRoute><Checkout /></ProtectedRoute>} /> */}
    <Route path='/login' element={<Login />} />
    <Route path='/signup' element={<Signup />} />

  </Routes>
}

export default Routers;