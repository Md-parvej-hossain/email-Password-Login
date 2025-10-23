import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from 'firebase/auth';
import { auth } from '../auth/firebase.init';
import {  useState } from 'react';
import { FaRegEye } from 'react-icons/fa';
import { FaEyeSlash } from 'react-icons/fa';
import { Link } from 'react-router';
const Register = () => {
  const [errorMs, setErrorMs] = useState('');
  const [susses, setSusses] = useState(false);
  const [show, setShow] = useState(false);
  
  const handealepassowardLogin = e => {
    e.preventDefault();
    console.log('Login password');
    const email = e.target.email.value;
    const password = e.target.password.value;
    const trams = e.target.trams.checked;
    console.log(email, password, trams);
    setErrorMs('');
    setSusses(false);
    if (!trams) {
      setErrorMs('Please accept ournters and Condition');
      return;
    }
    // password valedate
    // const passwordRegExp = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/;
    // if (passwordRegExp.test(password) === false) {
    //   setErrorMs(
    //     'Password munst have one lowercase ,oe Uppercase one degit ans 8 carecters longer'
    //   );
    //   return;
    // }
    createUserWithEmailAndPassword(auth, email, password)
      .then(resuld => {
        console.log(resuld);

        //email varifi
        sendEmailVerification(auth.currentUser).then(() => {
          // Email verification sent!
          // ...
          setSusses(true);
          alert('check your Email');
        });
      })
      .catch(error => {
        const errorMessage = error.message;
        console.log(errorMessage);
        setErrorMs(errorMessage);
      });
  };
  
  return (
    <div>
      <h1>Register Now!</h1>
      <div className="hero bg-base-200 w-5/12 mx-auto">
        <div className="hero-content flex-col lg:flex-row-reverse w-full">
          <div className="card bg-base-100 shrink-0 shadow-2xl w-full">
            <div className="card-body w-full">
              <form
                onSubmit={handealepassowardLogin}
                className="fieldset w-full"
              >
                <label className="label">Email</label>
                <input
                  type="email"
                  className="input w-full"
                  name="email"
                  placeholder="Email"
                  
                />
                <label className="label">Password</label>
                <div className="relative  flex  items-center ">
                  <input
                    type={show ? 'text' : 'password'}
                    className="input w-full"
                    name="password"
                    placeholder="Password"
                  />
                  <button
                    onClick={() => {
                      setShow(!show);
                    }}
                    className="absolute p-2 right-1 z-30 btn btn-xs"
                  >
                    {show ? <FaEyeSlash></FaEyeSlash> : <FaRegEye></FaRegEye>}
                  </button>
                </div>

                <div>
                  <a  className="link link-hover">Forgot password?</a>
                </div>
                <label className="label">
                  <input type="checkbox" name="trams" className="checkbox" />
                  Accept Terms and Condition
                </label>
                <button className="btn btn-neutral mt-4">register</button>
              </form>
              <p>
                Already hae an acount ? Please{' '}
                <Link className="text-amber-200" to={'/login'}>
                  Login
                </Link>
              </p>
              {errorMs && <p className="text-red-600">{errorMs}</p>}
              {susses && (
                <p className="text-green-500">user have create Susses fully</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
