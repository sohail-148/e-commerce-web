import React, { useState } from 'react';
import { Form, FormGroup, Container, Row, Col } from 'reactstrap';
import { toast } from 'react-toastify';
import { db, storage } from '../firebase.config';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { collection, addDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

const AddProducts = () => {
  const [enterTitle, setEnterTitle] = useState('');
  const [enterShortDesc, setEnterShortDesc] = useState('');
  const [enterDesc, setEnterDesc] = useState('');
  const [enterCategory, setEnterCategory] = useState('');
  const [enterPrice, setEnterPrice] = useState('');
  const [enterProductsImg, setEnterProductsImg] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const addProduct = async (e) => {
    e.preventDefault();

    if (!enterProductsImg) {
      toast.error('Please select a product image!');
      return;
    }
    if (enterCategory === '#') {
      toast.error('Please select a valid category!');
      return;
    }

    setLoading(true);

    try {
      const docRef = collection(db, 'products'); // fixed: removed erroneous await

      const storageRef = ref(storage, `productImages/${Date.now()}_${enterProductsImg.name}`);
      const uploadTask = uploadBytesResumable(storageRef, enterProductsImg);

      // fixed: added 'state_changed' as first argument — was missing, callbacks never fired
      uploadTask.on(
        'state_changed',
        null,
        (error) => {
          setLoading(false);
          toast.error('Image upload failed: ' + error.message);
        },
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          await addDoc(docRef, {
            title: enterTitle,
            shortDesc: enterShortDesc,
            description: enterDesc,
            category: enterCategory,
            price: Number(enterPrice),
            imgURL: downloadURL,
          });
          setLoading(false);
          toast.success('Product added successfully!');
          navigate('/dashboard/all-products');
        }
      );
    } catch (error) {
      setLoading(false);
      toast.error('Failed to add product: ' + error.message);
    }
  };

  return (
    <section>
      <Container>
        <Row>
          <Col lg="12">
            <h4 className="mb-5">Add Product</h4>

            {loading ? (
              <h4 className="py-5 fw-bolder">Loading...</h4>
            ) : (
              <Form onSubmit={addProduct}>
                <FormGroup className="form_group">
                  <span>Product Title</span>
                  <input
                    value={enterTitle}
                    onChange={(e) => setEnterTitle(e.target.value)}
                    type="text"
                    placeholder="Product Name"
                    required
                  />
                </FormGroup>

                <FormGroup className="form_group">
                  <span>Short Description</span>
                  <input
                    value={enterShortDesc}
                    onChange={(e) => setEnterShortDesc(e.target.value)}
                    type="text"
                    placeholder="Short Description"
                    required
                  />
                </FormGroup>

                <FormGroup className="form_group">
                  <span>Description</span>
                  <input
                    value={enterDesc}
                    onChange={(e) => setEnterDesc(e.target.value)}
                    type="text"
                    placeholder="Full Description"
                    required
                  />
                </FormGroup>

                <div className="d-flex align-items-center justify-content-between gap-5">
                  <FormGroup className="form_group w-50">
                    <span>Price</span>
                    <input
                      value={enterPrice}
                      onChange={(e) => setEnterPrice(e.target.value)}
                      type="number"
                      placeholder="Product Price"
                      min="0"
                      required
                    />
                  </FormGroup>

                  <FormGroup className="form_group w-50">
                    <span>Category</span>
                    <select
                      className="w-100 p-2"
                      value={enterCategory}
                      onChange={(e) => setEnterCategory(e.target.value)}
                      required
                    >
                      <option value="#">Select Category</option>
                      <option value="sofa">Sofa</option>
                      <option value="chair">Chair</option>
                      <option value="mobile">Mobile</option>
                      <option value="wireless">Wireless</option>
                      <option value="watch">Watch</option>
                      <option value="ElectronicAppliances">Electronic Appliances</option>
                      <option value="toys">Toys</option>
                    </select>
                  </FormGroup>
                </div>

                <FormGroup className="form_group">
                  <span>Product Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setEnterProductsImg(e.target.files[0])}
                    required
                  />
                </FormGroup>

                <button type="submit" className="buy_btn">
                  Add Product
                </button>
              </Form>
            )}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AddProducts;
