import React from 'react'
import '../styles/login.css'
import Helmet from '../components/helmet/Helmet'
import { Container, Row, Col, Form, FormGroup } from 'reactstrap'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'
import { storage } from '../firebase.config'
import { setDoc, doc } from 'firebase/firestore'
import { db } from '../firebase.config'
import { toast } from 'react-toastify'
import { auth } from '../firebase.config'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [file, setFile] = useState(null);
    const [loading, setloading] = useState(false);
    const navigate = useNavigate();

    const signup = async (e) => {
        e.preventDefault();
        setloading(true)
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            console.log(user)
            // Uploading the file to Firebase Storage

            const storageRef = ref(storage, `images/${Date.now() + username}`);
            const uploadTask = uploadBytesResumable(storageRef, file);
            uploadTask.on((error) => {
                toast.error(error.message);
            }, () => {
                // Once upload is successful, get the download URL
                getDownloadURL(uploadTask.snapshot.ref).then(async (downloadURL) => {
                    await updateProfile(user, {
                        displayName: username,
                        photoURL: downloadURL,
                    });
                    // console.log('User profile updated with photoURL:', downloadURL); // Debugging line
                    // Store user data in Firestore
                    await setDoc(doc(db, 'users', user.uid), {
                        uid: user.uid,
                        displayName: username,
                        email,
                        photoURL: downloadURL,
                    });
                });
            });
            setloading(false);
            toast.success('Account Created Successfully!');
            navigate('/login'); // Redirect to login page after successful signup

        } 
        catch (error) {
            setloading(false);
            toast.error('Somthing went Wrong.');
        }
    };


    return <Helmet title='Signup'>
        <section>
            <Container>
                <Row>
                    {
                        loading ? <Col className='text-center' lg='12'><h5 className='fw-bold'>Loading.....</h5>
                        </Col> : <Col lg='6' className='m-auto text-center '>
                            <h3 className='fw-bold mb-4'>Signup</h3>
                            <Form className='auth_form' onSubmit={signup}>
                                <FormGroup className='form_group'>
                                    <input type="text" placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)} />
                                </FormGroup>
                                <FormGroup className='form_group'>
                                    <input type="email" placeholder='Enter Your Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                                </FormGroup>
                                <FormGroup className='form_group'>
                                    <input type="password" placeholder='Enter Your Password' value={password} onChange={(e) => setPassword(e.target.value)} />
                                </FormGroup>
                                <FormGroup className='form_group'>
                                    <input type="file" onChange={(e) => setFile(e.target.files[0])} />
                                </FormGroup>
                                <button type='submit' className='buy_btn auth_btn'>Create an Account</button>
                                <p>Already have an Account? <Link to='/login'> Login</Link> </p>
                            </Form>
                        </Col>
                    }
                </Row>
            </Container>
        </section>
    </Helmet>

}

export default Signup