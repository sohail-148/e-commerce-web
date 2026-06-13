import React from 'react'
import { useState } from 'react'
import { Form, FormGroup, Container, Row, Col } from 'reactstrap'
import { toast } from 'react-toastify'
import { db, storage } from '../firebase.config'
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'
import { collection, addDoc } from 'firebase/firestore'
import { useNavigate } from 'react-router'

const AddProducts = () => {
  const [enterTitle, setEnterTitle] = useState('');
  const [enterShortDesc, setEnterShortDesc] = useState('');
  const [enterDesc, setEnterDesc] = useState('');
  const [enterCategory, setEnterCategory] = useState('');
  const [enterPrice, setEnterPrice] = useState('');
  const [enterProductsImg, setEnterProductsImg] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const addProduct = async e => {
    e.preventDefault();
    setLoading(true);
    // const product = {
    //   title: enterTitle,
    //   shortDesc: enterShortDesc,
    //   desc: enterCategory,
    //   price: enterPrice,
    //   category: enterCategory,
    //   imgUrl: enterProductsImg,
    // };

    //add product to firebase database
    try {
      const docRef = await collection(db, 'products');

      const storageRef = ref(storage, `productImages/${Date.now() + enterProductsImg.name}`);

      const uploadTask = uploadBytesResumable(storageRef, enterProductsImg);
      uploadTask.on(
        () => {
          toast.error('Images not uploaded');
        },
        () => {
          getDownloadURL(uploadTask.snapshot.ref).then(async (downloadURL) => {
            await addDoc(docRef, {
              title: enterTitle,
              shortDesc: enterShortDesc,
              desc: enterDesc,
              category: enterCategory,
              price: enterPrice,
              imgURL: downloadURL,
            });
          });
        });
      setLoading(false);
      toast.success('Product has been Added Successfully!');
       console.log( {
        title: enterTitle,
        shortDesc: enterShortDesc,
        desc: enterCategory,
        category: enterCategory,
        price: enterPrice,
        getDownloadURL
      });
      navigate("/dashboard/all-products");
    } catch (error) {
      setLoading(false);
      toast.error('Product Not Added');
    }
  };


  // const addProduct = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);

  //   try {
  //     // Ensure the product image is selected
  //     if (!enterProductsImg) {
  //       toast.error('Please select a product image!');
  //       setLoading(false);
  //       return;
  //     }

  //     // Reference to Firestore collection
  //     const docRef = collection(db, 'products');

  //     // Reference to Firebase Storage
  //     const storageRef = ref(storage,`productImages/${Date.now()}_${enterProductsImg.name}`);

  //     // Upload the image
  //     const uploadTask = uploadBytesResumable(storageRef, enterProductsImg);

  //     uploadTask.on(
  //       'state_changed',
  //       null,
  //       (error) => {
  //         // Error callback
  //         toast.error(`Image upload failed: ${error.message}`);
  //         setLoading(false);
  //       },
  //       async () => {
  //         // Success callback
  //         const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

  //         // Add product details to Firestore
  //         await addDoc(docRef, {
  //           title: enterTitle,
  //           shortDesc: enterShortDesc,
  //           desc: enterDesc,
  //           category: enterCategory,
  //           price: enterPrice,
  //           imgURL: downloadURL,
  //         });

  //         // Success notification and navigation
  //         toast.success('Product has been added successfully!');
  //         console.log(addProduct)
  //         navigate('/dashboard/all-products');
  //         setLoading(false);
  //       }
  //     );
  //   } catch (error) {
  //     setLoading(false);
  //     toast.error(`Failed to add product: ${error.message}`);
  //   }
  // };

  return (
    <section>
      <Container>
        <Row>
          <Col lg='12'>
            <h4 className='mb-5'>Add Product</h4>

            {
              loading ? (
                <h4 className='py-5 fw-bolder'> Loading...</h4>) : (
                <>
                  <Form onSubmit={addProduct}>
                    <FormGroup className='form_group'>
                      <span>Product Title</span>
                      <input value={enterTitle} onChange={(e) => setEnterTitle(e.target.value)} type="text" placeholder="Add Product Name" required />
                    </FormGroup>

                    <FormGroup className='form_group'>
                      <span>Short Desription</span>
                      <input value={enterShortDesc} onChange={(e) => setEnterShortDesc(e.target.value)} type="text" placeholder="Add Short Desription" required />
                    </FormGroup>

                    <FormGroup className='form_group'>
                      <span> Desription</span>
                      <input value={enterDesc} onChange={(e) => setEnterDesc(e.target.value)} type="text" placeholder="Add Desription" required />
                    </FormGroup>

                    <div className='d-flex align-items-center justify-content-between gap-5'>
                      <FormGroup className='form_group w-50'>
                        <span> Price</span>
                        <input value={enterPrice} onChange={(e) => setEnterPrice(e.target.value)} type="number" placeholder="Add Product Price" required />
                      </FormGroup>

                      <FormGroup className='form_group w-50'>
                        <span> Category</span>
                        <select className='w-100 p-2' value={enterCategory} onChange={(e) => setEnterCategory(e.target.value)} required >
                          <option value="#">Select Category </option>
                          <option value="sofa">Sofa</option>
                          <option value="chair">Chair</option>
                          <option value="mobile">Mobile</option>
                          <option value="wireless">Wireless</option>
                          <option value="ElectronicApplainces">Electronic Applainces</option>
                          <option value="toys"> Toys</option>
                        </select>
                      </FormGroup>

                    </div>

                    <div>
                      <FormGroup className='form_group'>
                        <span> Product Image</span>
                        <input type="file" onChange={(e) => setEnterProductsImg(e.target.files[0])} required />

                      </FormGroup>
                    </div>
                    <button type='submit' className='buy_btn'>Add Product</button>
                  </Form>
                </>
              )
            }

          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default AddProducts