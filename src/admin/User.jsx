// import React from 'react'
// import { Row, Col } from 'reactstrap'
// import useGetData from '../custom-hooks/useGetData'
// import { db } from '../firebase.config'
// import { doc, deleteDoc } from 'firebase/firestore'
// import { toast } from 'react-toastify'
// const User = () => {
//   const { data: usersData, loading } = useGetData('users')
//   const deleteUser = async (id) => {
//     await deleteDoc(doc(db, 'users', id));
//     toast.success('User Deleted Successfully.')
//   }
//   return <section>
//     <Row>
//       <Col lg='12'>
//         <h4 className='fw-bold'>

//         </h4>
//       </Col>
//       <Col lg='12' className='pt-5'>
//         <table className='table'>
//           <thead>
//             <tr>
//               <th>Image</th>
//               <th>UserName</th>
//               <th>Email</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {/* {
//               loading ? <h4 className='fw-bold'>Loading....</h4> : usersData?.map(user => (
//                 <tr key={user.uid}>
//                   <td><img src={user.photoURL} alt="" /></td>
//                   <td>{user.displayName}</td>
//                   <td>{user.email}</td>
//                   <td><button className='btn btn-danger' onClick={() => { deleteUser(user.uid) }}>Delete</button></td>
//                 </tr>
//               ))
//             } */}

//             {loading ? (
//               <h4 className='fw-bold'>Loading...</h4>
//             ) : usersData.length === 0 ? (
//               <tr>
//                 <td colSpan="4">No users found</td>
//               </tr>
//             ) : (
//               usersData.map(user => (
//                 <tr key={user.uid}>
//                   <td><img src={user.photoURL} alt="" /></td>
//                   <td>{user.displayName}</td>
//                   <td>{user.email}</td>
//                   <td><button className='btn btn-danger' onClick={() => { deleteUser(user.uid) }}>Delete</button></td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </Col>
//     </Row>
//   </section>
// }

// export default User

import React from 'react';
import { Row, Col } from 'reactstrap';
import useGetData from '../custom-hooks/useGetData';
import { db } from '../firebase.config';
import { doc, deleteDoc } from 'firebase/firestore';
import { toast } from 'react-toastify';

const User = () => {
  const { data: usersData, loading } = useGetData('users');

  const deleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteDoc(doc(db, 'users', id));
        toast.success('User deleted successfully.');
      } catch (error) {
        console.error('Error deleting user:', error);
        toast.error('Failed to delete user.');
      }
    }
  };

  return (
    <section>
      <Row>
        <Col lg="12">
          <h4 className="fw-bold">User Management</h4>
        </Col>
        <Col lg="12" className="pt-5">
          {loading ? (
            <h4 className="fw-bold">Loading...</h4>
          ) : usersData.length === 0 ? (
            <h5 className="text-center">No users found.</h5>
          ) : (
            <table className="table table-responsive">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>UserName</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {usersData.map((user) => (
                  <tr key={user.uid}>
                    <td>
                      <img
                        src={user.photoURL}
                        alt={`${user.displayName}'s profile`}
                        style={{ width: '50px', borderRadius: '50%' }}
                      />
                    </td>
                    <td>{user.displayName}</td>
                    <td>{user.email}</td>
                    <td>
                      <button
                        className="btn btn-danger"
                        onClick={() => deleteUser(user.uid)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Col>
      </Row>
    </section>
  );
};

export default User;
