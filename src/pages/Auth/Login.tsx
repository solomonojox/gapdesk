import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import assets from '../../assets/images/assets';
import { adminLogin } from '../../services/Auth/AdminAuthService';
import { toast } from 'react-toastify';
import Spinner from '../../ui/Spinner';
import { useAuth } from '../../context/useAuth'

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth()

  const handleSubmit = async () => {
    setLoading(true)
    const data = { email, password };
    function extractDomain(email: string) {
      if (!email.includes('@')) {
        return 'Invalid email';
      }

      return email.split('@')[1];
    }
    const domain = extractDomain(email)

    try {
      const res = await adminLogin(data, domain)
      // console.log('login', res.data.token)
      if (res.success === false) {
        toast.error(res.message)
      } else {
        // if (res.data.isChangePasswordEnforced === true) {
        //   toast.error('Please change your password.')
        //   navigate(`/reset-password?token=${res.data.token}`)
        //   return
        // }
        toast.success(res.message)
        login(res.data.token);
        localStorage.setItem("gapdesk_user_permissions", JSON.stringify(res.data.permissions))
        navigate('/dashboard')
      }
    } catch (err: any) {
      console.log(err)
      if (err.status === 500) {
        toast.error('Failed to login, please try again later.')
      } else {
        toast.error(err.message)
      }
    } finally {
      setLoading(false)
    }
  };

  const isNotAuthenticated = !email || !password

  return (
    <div className="min-h-screen flex">
      {/* Left side - Image */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-blue-800 items-center justify-center">
        <img src={assets.adminlogin} alt="loginImage" className="w-full h-full object-cover" />
      </div>

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50 rounded">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-lg shadow-lg p-7">
            {/* Question mark icon */}
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 border-2 border-primary rounded-full flex items-center justify-center">
                <span className="text-primary text-xl font-bold">?</span>
              </div>
            </div>

            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-semibold text-gray-900 mb-2">Welcome Back</h1>
              <p className="text-gray-600">Sign in to your Helpdesk account</p>
            </div>

            {/* Form */}
            <div className="space-y-3">
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>

              {/* Password */}
              <div className='relative'>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                />
                {showPassword ? (
                  <button className='absolute right-2 bottom-0.5 transform -translate-y-1/2 text-xs bg-primary text-white px-2 py-0.5 rounded' onClick={() => setShowPassword(!showPassword)}>Hide</button>
                ) : (
                  <button className='absolute right-2 bottom-0.5 transform -translate-y-1/2 text-xs bg-primary text-white px-2 py-0.5 rounded' onClick={() => setShowPassword(!showPassword)}>Show</button>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  className='text-xs text-primary hover:text-primaryHover'
                  onClick={() => navigate('/forgot-password')}
                >
                  Forgot Password?
                </button>
              </div>

              {/* Sign In Button */}
              <button
                onClick={handleSubmit}
                disabled={isNotAuthenticated}
                className={`w-full text-white py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition duration-200 flex items-center justify-center ${isNotAuthenticated ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-primaryHover'}`}
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                  />
                </svg>
                Sign In
              </button>
            </div>

            {/* Sign Up Link */}
            <div className="text-center mt-6">
              <p className="text-sm text-gray-600">
                Don't have an account?{" "}
                <Link to="/register" className="text-primary hover:text-primaryHover font-medium">
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {loading && <Spinner />}
    </div>
  );
};

export default Login;