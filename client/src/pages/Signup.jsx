import {Link, useNavigate} from 'react-router-dom';
import {Alert, Label, Spinner, TextInput } from 'flowbite-react';
import { useState } from 'react';


export default function Signup() {
  const [formData, setFormData] = useState({});
  const [errorMessage, setErrorMessage] = useState(null);
  const[loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({...formData, [e.target.id]: e.target.value.trim()});
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.email || !formData.password) {
      setErrorMessage('All fields are required');
      return;
    }
    try {
      setLoading(true);
      setErrorMessage(null);
      const res =await fetch ('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success === false) {
        setLoading(false);
        return setErrorMessage(data.message);
      } 
      console.log('Signup successful:', data);
      setLoading(false);
      if(res.ok){
        navigate('/sign-in');
      }
    } catch (error) {
      setErrorMessage(error.message);
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen mt-20'>
      <div className="flex p-3 max-w-3xl mx-auto gap-10 flex-col md:flex-row md:items-center">  
        {/* left */}
        <div className='flex-1'>
          <Link to="/" className="self-center whitespace-nowrap text-sm sm:text-xl font-semibold dark:text-white">
            <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white font-bold">
              Common Table
            </span>
            📖✒️
          </Link>
          <p className='text-sm mt-5'>
            Sign up to access the Common Table platform and unlock a world of collaborative writing and knowledge sharing. Create your account today and join our vibrant community of writers, researchers, and enthusiasts. Start your journey towards seamless collaboration and meaningful contributions!
          </p>
        </div>
        {/* right */}
        <div className='flex-1'>
          <form className='flex flex-col gap-4' onSubmit={handleSubmit}>
            <div>
              <Label>Your Username</Label>
              <TextInput type='text' placeholder='Enter your username' id='username' onChange={handleChange} />
            </div>
            <div>
              <Label>Your Email</Label>
              <TextInput type='email' placeholder='name@gmail.com' id='email' onChange={handleChange} />
            </div>
            <div>
              <Label>Your Password</Label>
              <TextInput type='password' placeholder='Enter your password' id='password' onChange={handleChange} />
            </div>
            <button className='bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg mt-3 ' disabled={loading}>
              {
                loading ?(
                  <>
                   <Spinner size='sm'/>
                   <span className='pl-3'>Loading.....</span>
                  </>

                ) : "Sign Up"
              }
              </button>
            <p className='text-sm mt-3'>Already have an account? <Link to="/sign-in" className='text-purple-500'>Sign In</Link></p>
          </form>
        </div>
         {errorMessage && (
          <Alert color="failure" className='mt-5'>
            {errorMessage}
          </Alert>
         )}

        </div>

    </div>
  )
}
 