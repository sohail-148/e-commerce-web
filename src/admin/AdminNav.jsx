import React from 'react';
import { Container, Row } from 'reactstrap';
import logo from '../assets/images/eco-logo.png';
import userIcon from '../assets/images/user-icon.png';
import useAuth from '../custom-hooks/useAuth';
import '../styles/admin_nav.css';
import { NavLink } from 'react-router-dom';

const admin_nav = [
  { display: 'Dashboard', path: '/dashboard' },
  { display: 'All Products', path: '/dashboard/all-products' },
  { display: 'Add Product', path: '/dashboard/add-product' },
  { display: 'Users', path: '/dashboard/user' },
  // 'Orders' removed — route does not exist yet
];

const AdminNav = () => {
  const { currentUser } = useAuth();

  return (
    <>
      <header className="admin_header">
        <div className="admin_nav-top">
          <Container>
            <div className="admin_nav-wrapper-top">
              <div className="logo">
                <img src={logo} alt="ShoppingHub logo" />
                <h2>ShoppingHub</h2>
              </div>
              <div className="search_box-1">
                <input type="text" placeholder="Search...." />
                {/* fixed: className instead of class */}
                <span>
                  <i className="ri-search-line"></i>
                </span>
              </div>
              <div className="admin_nav-top-right">
                <span>
                  <i className="ri-notification-line"></i>
                </span>
                <span>
                  <i className="ri-settings-2-line"></i>
                </span>
                {/* fixed: fallback to userIcon when photoURL is null */}
                <img
                  src={currentUser?.photoURL || userIcon}
                  alt="Admin profile"
                  style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                />
              </div>
            </div>
          </Container>
        </div>
      </header>

      <section className="admin_menu p-0">
        <Container>
          <Row>
            <div className="admin_navigation">
              <ul className="admin_menu-list">
                {admin_nav.map((item, index) => (
                  <li className="admin_menu-item" key={index}>
                    <NavLink
                      className={(navClass) =>
                        navClass.isActive ? 'active_admin-menu' : ''
                      }
                      to={item.path}
                    >
                      {item.display}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default AdminNav;
