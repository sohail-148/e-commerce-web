import React, { useRef, useEffect } from 'react';
import './header.css';
import { Container, Row } from 'reactstrap';
import logo from '../../assets/images/eco-logo.png';
import { Link, useNavigate, NavLink } from 'react-router-dom';
import userIcon from '../../assets/images/user-icon.png';
import 'remixicon/fonts/remixicon.css';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import useAuth from '../../custom-hooks/useAuth';
import { auth } from '../../firebase.config';
import { signOut } from 'firebase/auth';
import { toast } from 'react-toastify';

const nav_links = [
  { path: '/home', display: 'Home' },
  { path: '/shop', display: 'Shop' },
  { path: '/cart', display: 'Cart' },
];

const Header = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const headerRef = useRef(null);
  const profileActionRef = useRef(null);

  useEffect(() => {
    const stickyHeaderFunction = () => {
      if (headerRef.current) {
        if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
          headerRef.current.classList.add('sticky_header');
        } else {
          headerRef.current.classList.remove('sticky_header');
        }
      }
    };
    window.addEventListener('scroll', stickyHeaderFunction);
    return () => window.removeEventListener('scroll', stickyHeaderFunction);
  }, []);

  const logout = () => {
    signOut(auth)
      .then(() => {
        toast.success('Logged out successfully.');
        navigate('/home');
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };

  const toggleProfileActions = () => {
    if (profileActionRef.current) {
      profileActionRef.current.classList.toggle('show_profileActions');
    }
  };

  return (
    <header ref={headerRef} className="header">
      <Container>
        <Row>
          <div className="nav_wrapper">
            <Link to="/home" className="logolink">
              <div className="logo">
                <img src={logo} alt="ShoppingHub logo" />
                <div>
                  <h1>ShoppingHub</h1>
                </div>
              </div>
            </Link>

            <div className="navigation">
              <ul className="menu">
                {nav_links.map((item, index) => (
                  <li className="nav_item" key={index}>
                    <NavLink
                      className={(navClass) => (navClass.isActive ? 'nav_active' : '')}
                      to={item.path}
                    >
                      {item.display}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="nav_icons">
              {/* fixed: className instead of class on <i> elements */}
              <span className="cart_icon" onClick={() => navigate('/cart')}>
                <i className="ri-shopping-bag-line"></i>
                <span className="badge">{totalQuantity}</span>
              </span>

              <div className="profile">
                <motion.img
                  onClick={toggleProfileActions}
                  whileTap={{ scale: 1.2 }}
                  src={currentUser?.photoURL || userIcon}
                  alt="User profile"
                />
                <div
                  className="profile_actions"
                  ref={profileActionRef}
                  onClick={toggleProfileActions}
                >
                  {currentUser ? (
                    <div className="d-flex flex-column align-items-center gap-2">
                      <span className="fw-bold">{currentUser.displayName}</span>
                      {/* fixed: dashboard link only shown to logged-in users */}
                      <Link to="/dashboard">Dashboard</Link>
                      <span onClick={logout} style={{ cursor: 'pointer' }}>
                        Logout
                      </span>
                    </div>
                  ) : (
                    <div className="d-flex flex-column align-items-center gap-2">
                      <Link to="/signup">Signup</Link>
                      <Link to="/login">Login</Link>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mobile_menu">
              <span>
                <i className="ri-menu-2-line"></i>
              </span>
            </div>
          </div>
        </Row>
      </Container>
    </header>
  );
};

export default Header;
