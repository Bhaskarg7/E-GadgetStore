import { Link } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

const RegistrationForm = () => {
  async function handleRegister(event) {
    event.preventDefault();

    const name = event.target.name.value;
    const email = event.target.email.value;
    const username = event.target.username.value;
    const password = event.target.password.value;

    try {
      const response = await fetch("http://localhost:8000/api/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, username, password }),
      });
      

      const data = await response.json();
      if (response.ok) {
        toast.success('User registered successfully!');
      } else {
        toast.error(data.message || 'Registration failed');
      }
    } catch (error) {
      toast.error('Error connecting to the server');
    }
  }

  return (
    <section className='loginform'>
      <Toaster />
      <div className='container-login'>
        <div className='wrapper'>
          <div className='heading-login'>
            <h1>Sign Up</h1>
            <p>
              Already a user?{' '}
              <span>
                <Link to='/login'>Login here</Link>
              </span>
            </p>
          </div>
          <form onSubmit={handleRegister} className='form'>
            <label className='label name'>
              Name
              <input type='text' name='name' placeholder='Enter your name' required />
            </label>
            <label className='label'>
              Email
              <input type='email' name='email' placeholder='Enter your email' required />
            </label>
            <label className='label'>
              Username
              <input type='text' name='username' placeholder='Choose a username' required />
            </label>
            <label className='label'>
              Password
              <input type='password' name='password' placeholder='Create a password' required />
            </label>
            <p className='forgot-pass'>
              By signing up, you agree to our{' '}
              <span>
                <Link to='/termsNconditions'>terms & conditions</Link>
              </span>
            </p>
            <button className='submit-btn' type='submit'>Sign Up</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
