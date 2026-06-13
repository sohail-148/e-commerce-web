import React from 'react'
import { Container, Row, Col } from 'reactstrap'
// import productImg from '../assets/images/arm-chair-03.jpg'
import useGetData from '../custom-hooks/useGetData'
import { db } from '../firebase.config'
import { doc, deleteDoc } from 'firebase/firestore'
import { toast } from 'react-toastify'

const AllProducts = () => {
  // const deleteProduct = async (id) => {
  //   await deleteDoc(doc(db, 'products', id));
  //   toast.success('Product Deleted Successfully.')
  // }
  const confirmDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteDoc(doc(db, 'products', id));
      toast.success('Product Deleted Successfully.');
    }
  };

  const { data: productsData, loading } = useGetData('products');
  // console.log( "added succesfully");
  return <section>
    <Container>
      <Row>
        <Col lg='12'>
          <table className='table'>
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Category</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? <h3>loading.....</h3> :
                productsData.map(item => (
                  <tr key={item.id}>
                    <td><img src={item.imgURL} alt="" /></td>
                    <td>{item.title}</td>
                    <td>{item.category}</td>
                    <td> ₹ {item.price}</td>
                    <td><button className='btn btn-danger' onClick={() => { confirmDelete(item.id) }}>Delete</button></td>
                  </tr>
                )
                )
              }
            </tbody>
          </table>
        </Col>
      </Row>
    </Container>
  </section>
}
export default AllProducts;