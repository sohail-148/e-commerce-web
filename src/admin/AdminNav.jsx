import React from 'react'
import { Container, Row } from 'reactstrap'
import logo from '../assets/images/eco-logo.png'
import useAuth from '../custom-hooks/useAuth'
import '../styles/admin_nav.css'
import { NavLink } from 'react-router-dom'

const admin_nav = [
    {
        display: 'DashBoard',
        path: '/dashboard',
    },
    {
        display: 'All-Products',
        path: '/dashboard/all-products',
    },
    {
        display: 'Orders ',
        path: '/dashboard/orders',
    },
    {
        display: 'Users ',
        path: '/dashboard/user',
    }
]
const AdminNav = () => {
    const { currentUser } = useAuth();
    
    return <><header className='admin_header'>
        <div className="admin_nav-top">
            <Container>
                <div className='admin_nav-wrapper-top'>
                    <div className='logo'>
                        <img src={logo} alt="" />
                        <h2>ShoppingHub</h2>
                    </div>
                    <div className='search_box-1'>
                        <input type="text" placeholder='Search....' />
                        <span><i class="ri-search-line"></i></span>
                    </div>
                    <div className='admin_nav-top-right'>
                        <span><i class="ri-notification-line"></i></span>
                        <span><i class="ri-settings-2-line"></i></span>
                        <img src={currentUser && currentUser.photoURL} alt="" />
                    </div>
                </div>
            </Container>
        </div>
    </header>

        <section className='admin_menu p-0'>
            <Container>
                <Row>
                    <div className="admin_navigation">
                        <ul className='admin_menu-list'>
                            {
                                admin_nav.map((item, index) => (
                                    <li className="admin_menu-item" key={index}>
                                        <NavLink className={navClass => navClass.isActive ? 'active_admin-menu' : ''} to={item.path}>
                                            {item.display}
                                        </NavLink>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                </Row>
            </Container>
        </section>
    </>
}

export default AdminNav;


//AI Corrections

// import React from 'react';
// import { Container, Row } from 'reactstrap';
// import logo from '../assets/images/eco-logo.png';
// import useAuth from '../custom-hooks/useAuth';
// import '../styles/admin_nav.css';
// import { NavLink } from 'react-router-dom';

// const admin_nav = [
//     {
//         display: 'DashBoard',
//         path: '/dashboard',
//     },
//     {
//         display: 'All-Products',
//         path: '/dashboard/all-products',
//     },
//     {
//         display: 'Orders',
//         path: '/dashboard/orders',
//     },
//     {
//         display: 'Users',
//         path: '/dashboard/users',
//     }
// ];

// const AdminNav = () => {
//     const { currentUser } = useAuth();

//     // Placeholder image for when currentUser or imageURL is not available
//     const userImage = currentUser && currentUser.imageURL ? currentUser.imageURL : 'path/to/default-avatar.png';

//     return (
//         <>
//             <header className='admin_header'>
//                 <div className="admin_nav-top">
//                     <Container>
//                         <div className='admin_nav-wrapper-top'>
//                             <div className='logo'>
//                                 <img src={logo} alt="logo" />
//                                 <h2>ShoppingHub</h2>
//                             </div>
//                             <div className='search_box-1'>
//                                 <input type="text" placeholder='Search....' />
//                                 <span><i className="ri-search-line"></i></span>
//                             </div>
//                             <div className='admin_nav-top-right'>
//                                 <span><i className="ri-notification-line"></i></span>
//                                 <span><i className="ri-settings-2-line"></i></span>
//                                 {/* Check if currentUser exists before rendering image */}
//                                 {currentUser && currentUser.imageURL && (
//                                     <img src={userImage} alt="User profile" />
//                                 )}
//                             </div>
//                         </div>
//                     </Container>
//                 </div>
//             </header>

//             <section className='admin_menu p-0'>
//                 <Container>
//                     <Row>
//                         <div className="admin_navigation">
//                             <ul className='admin_menu-list'>
//                                 {
//                                     admin_nav.map((item, index) => (
//                                         <li className="admin_menu-item" key={index}>
//                                             <NavLink
//                                                 className={(navClass) => navClass.isActive ? 'active_admin-menu' : ''}
//                                                 to={item.path}
//                                             >
//                                                 {item.display}
//                                             </NavLink>
//                                         </li>
//                                     ))
//                                 }
//                             </ul>
//                         </div>
//                     </Row>
//                 </Container>
//             </section>
//         </>
//     );
// };

// export default AdminNav;


// import React from 'react';
// import { Container, Row } from 'reactstrap';
// import logo from '../assets/images/eco-logo.png';
// import useAuth from '../custom-hooks/useAuth';
// import '../styles/admin_nav.css';
// import { NavLink } from 'react-router-dom';

// const admin_nav = [
//   { display: 'DashBoard', path: '/dashboard' },
//   { display: 'All-Products', path: '/dashboard/all-products' },
//   { display: 'Orders', path: '/dashboard/orders' },
//   { display: 'Users', path: '/dashboard/users' },
// ];

// const AdminNav = () => {
//   const { currentUser } = useAuth();

//   return (
//     <>
//       <header className='admin_header'>
//         <div className="admin_nav-top">
//           <Container>
//             <div className='admin_nav-wrapper-top'>
//               <div className='logo'>
//                 <img src={logo} alt="logo" />
//                 <h2>ShoppingHub</h2>
//               </div>
//               <div className='search_box-1'>
//                 <input type="text" placeholder='Search....' />
//                 <span><i className="ri-search-line"></i></span>
//               </div>
//               <div className='admin_nav-top-right'>
//                 <span><i className="ri-notification-line"></i></span>
//                 <span><i className="ri-settings-2-line"></i></span>
//                 {/* Display user photoURL or a fallback */}
//                 <img 
//                   src={currentUser?.photoURL || 'path/to/default-avatar.png'} 
//                   alt="User profile" 
//                 />
//               </div>
//             </div>
//           </Container>
//         </div>
//       </header>

//       <section className='admin_menu p-0'>
//         <Container>
//           <Row>
//             <div className="admin_navigation">
//               <ul className='admin_menu-list'>
//                 {admin_nav.map((item, index) => (
//                   <li className="admin_menu-item" key={index}>
//                     <NavLink className={navClass => navClass.isActive ? 'active_admin-menu' : ''} to={item.path}>
//                       {item.display}
//                     </NavLink>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </Row>
//         </Container>
//       </section>
//     </>
//   );
// };

// export default AdminNav;
