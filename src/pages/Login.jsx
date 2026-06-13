import React from 'react'
import '../styles/login.css'
import Helmet from '../components/helmet/Helmet'
import { Container, Row, Col, Form, FormGroup } from 'reactstrap'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase.config'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [loading, setloading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('')
  const navigate = useNavigate();
  const signIn = async (e) => {
    e.preventDefault();
    setloading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      console.log(user);

      
      setloading(false);
      toast.success('Logged in Successfully!');
      navigate('/Checkout');
    } catch (error) {
      setloading(false);
      toast.error("Please check Email-ID and Password");
    }
  }
  return <Helmet title='login'>
    <section>
      <Container>
        <Row>

          {loading ? <Col className='text-center' lg='12'><h5 className='fw-bold'>Loading.....</h5>
          </Col> : <Col lg='6' className='m-auto text-center '>
            <h3 className='fw-bold mb-4'>Login</h3>
            <Form className='auth_form' onSubmit={signIn}>
              <FormGroup className='form_group'>
                <input type="email" placeholder='Enter Your Email' value={email} onChange={(e) => setEmail(e.target.value)} />
              </FormGroup>
              <FormGroup className='form_group'>
                <input type="password" placeholder='Enter Your Password' value={password} onChange={(e) => setPassword(e.target.value)} />
              </FormGroup>
              <button type='submit' className='buy_btn auth_btn'>Login</button>
              <p>Don't have an Account? <Link to='/Signup'> Create an Account</Link> </p>
            </Form>
          </Col>
          }
        </Row>
      </Container>
    </section>
  </Helmet>

}

export default Login