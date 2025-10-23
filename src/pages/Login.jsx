import { Link } from 'react-router';
import { auth } from '../auth/firebase.init';
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { useRef } from 'react';

const Login = () => {
  //login with email passworld
  const emailRef = useRef();
  const handaleEmailPassWord = e => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    console.log(email, password);
    signInWithEmailAndPassword(auth, email, password)
      .then(userCredential => {
        const user = userCredential.user;
        if (!user.emailVerified) {
          alert('Plese varefide your Email');
        } else {
          console.log('Susses');
        }
      })
      .catch(error => {
        const errorMessage = error.message;
        console.log(errorMessage);
      });
  };
  const handaleForgetPass = () => {
    console.log(emailRef.current.value);
    const email = emailRef.current.value;
    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert('chack your Email ');
      })
      .catch(error => {
        console.log(error);
      });
  };
  return (
    <div className="my-10 w-6/12 mx-auto">
      <h1>This is a Email PassWorld login</h1>
      <form onSubmit={handaleEmailPassWord} className="fieldset">
        <label className="label">Email</label>
        <input
          type="email"
          className="input w-full"
          name="email"
          placeholder="Email"
          ref={emailRef}
        />
        <label className="label">Password</label>
        <input
          type="password"
          className="input w-full"
          placeholder="Password"
          name="password"
        />
        <div>
          <a onClick={handaleForgetPass} className="link link-hover">
            Forgot password?
          </a>
        </div>
        <button className="btn btn-neutral mt-4">Login</button>

        <p>
          You have not acout plese register now{' '}
          <Link to={'/register'}>Register</Link>{' '}
        </p>
      </form>
    </div>
  );
};

export default Login;
