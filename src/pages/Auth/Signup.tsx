import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import assets from '../../assets/images/assets';
import { adminSignUp } from '../../services/Auth/AdminAuthService';
import Spinner from '../../ui/Spinner';
import { toast } from 'react-toastify'

const Signup = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [contactPhoneNumber, setContactPhoneNumber] = useState('');
    const [companyId, setCompanyId] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async () => {
        // Check if passwords match before submitting
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }
        
        setLoading(true)
        const data = { fullName, email, companyName, contactPhoneNumber, companyID: companyId, password };
        function extractDomain(email: string) {
            if (!email.includes('@')) {
                return 'Invalid email';
            }

            return email.split('@')[1];
        }
        const domain = extractDomain(email)

        try {
            const res = await adminSignUp(data, domain)
            console.log(res)
            if (res.success === false) {
                toast.error(res.message)
            } else {
                toast.success(res.message)
                navigate('/verify-account')
            }
        } catch (err: any) {
            console.log(err)
        } finally {
            setLoading(false)
        }
    };

    function isCompanyEmail(email: string) {
        const commonDomains = [
            "gmail.com",
            "yahoo.com",
            "outlook.com",
            "hotmail.com",
            "aol.com",
            "icloud.com",
            "zoho.com",
            "mail.com",
            "yandex.com",
            "protonmail.com",
            "gmx.com",
        ];

        // Regular expression for a valid email format
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!emailPattern.test(email)) {
            return false; // Invalid email format
        }

        // Extract domain
        const domain = email.split("@")[1].toLowerCase();

        // Check if it's a common public email provider
        return !commonDomains.includes(domain);
    }

    // Validate email
    useEffect(() => {
        if (!isCompanyEmail(email) && email) {
            setEmailError('Please use a company email');
        } else {
            setEmailError('');
        }
    }, [email]);

    // Validate password match
    useEffect(() => {
        if (confirmPassword && password !== confirmPassword) {
            setPasswordError('Passwords do not match');
        } else {
            setPasswordError('');
        }
    }, [password, confirmPassword]);

    const isNotAuthenticated = !fullName || !email || !companyName || !contactPhoneNumber || !companyId || !password || !confirmPassword || !!emailError || !!passwordError;

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-gray-50">
            {/* Left side - Image (hidden on mobile) */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-blue-800">
                <div className="fixed top-0 left-0 w-1/2 h-full flex items-center justify-center ">
                    <img src={assets.adminsignup} alt="signupImage" className='w-full h-full object-cover' />
                </div>
            </div>

            {/* Right side - Signup Form */}
            <div className="w-full lg:w-1/2 flex justify-center p-4 sm:p-6 md:p-8 lg:p-10">
                <div className="w-full max-w-md my-auto lg:my-0 lg:py-8">
                    <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
                        {/* Question mark icon */}
                        <div className="flex justify-center mb-6">
                            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                                <span className="text-white text-xl font-bold">?</span>
                            </div>
                        </div>

                        {/* Header */}
                        <div className="text-center mb-6 sm:mb-8">
                            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Create Account</h1>
                            <p className="text-gray-600">Join Gapdesk today</p>
                        </div>

                        {/* Form */}
                        <div className="space-y-4 sm:space-y-3">
                            {/* Full Name */}
                            <div>
                                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    id="fullName"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    placeholder="Enter your full name"
                                    className="w-full px-3 py-2 sm:py-2.5 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm sm:text-base"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                                    Corporate Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    className={`w-full px-3 py-2 sm:py-2.5 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm sm:text-base ${emailError ? 'border-red-500' : 'border-gray-300'}`}
                                />
                                {emailError && <p className="text-red-500 text-xs mt-1">{emailError}</p>}
                            </div>

                            {/* Company name */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                                    Company Name
                                </label>
                                <input
                                    type="text"
                                    id="companyName"
                                    value={companyName}
                                    onChange={(e) => setCompanyName(e.target.value)}
                                    placeholder="Enter your company name"
                                    className="w-full px-3 py-2 sm:py-2.5 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm sm:text-base"
                                />
                            </div>

                            {/* Contact phone number */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                                    Contact Phone Number
                                </label>
                                <input
                                    type="text"
                                    id="contactPhoneNumber"
                                    value={contactPhoneNumber}
                                    onChange={(e) => setContactPhoneNumber(e.target.value)}
                                    placeholder="Enter your contact phone number"
                                    className="w-full px-3 py-2 sm:py-2.5 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm sm:text-base"
                                />
                            </div>

                            {/* Company ID */}
                            <div>
                                <label htmlFor="companyId" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                                    Company CAC <span className="text-gray-400 text-xs">(optional)</span>
                                </label>
                                <input
                                    type="text"
                                    id="companyId"
                                    value={companyId}
                                    onChange={(e) => setCompanyId(e.target.value)}
                                    placeholder="Enter your company CAC"
                                    className="w-full px-3 py-2 sm:py-2.5 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm sm:text-base"
                                />
                            </div>

                            {/* Password */}
                            <div className='relative'>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                                    Password
                                </label>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Create a password"
                                    className="w-full px-3 py-2 sm:py-2.5 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm sm:text-base"
                                />
                                {showPassword ? (
                                    <button type="button" className='absolute right-2 bottom-1 transform -translate-y-1/2 text-xs bg-primary text-white px-2 py-0.5 rounded' onClick={() => setShowPassword(!showPassword)}>Hide</button>
                                ) : (
                                    <button type="button" className='absolute right-2 bottom-1 transform -translate-y-1/2 text-xs bg-primary text-white px-2 py-0.5 rounded' onClick={() => setShowPassword(!showPassword)}>Show</button>
                                )}
                            </div>

                            {/* Confirm Password */}
                            <div className='relative'>
                                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                                    Confirm Password
                                </label>
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    id="confirmPassword"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Confirm your password"
                                    className={`w-full px-3 py-2 sm:py-2.5 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm sm:text-base ${passwordError ? 'border-red-500' : 'border-gray-300'}`}
                                />
                                {showConfirmPassword ? (
                                    <button type="button" className='absolute right-2 bottom-1 transform -translate-y-1/2 text-xs bg-primary text-white px-2 py-0.5 rounded' onClick={() => setShowConfirmPassword(!showConfirmPassword)}>Hide</button>
                                ) : (
                                    <button type="button" className='absolute right-2 bottom-1 transform -translate-y-1/2 text-xs bg-primary text-white px-2 py-0.5 rounded' onClick={() => setShowConfirmPassword(!showConfirmPassword)}>Show</button>
                                )}
                                {passwordError && <p className="text-red-500 text-xs mt-1">{passwordError}</p>}
                            </div>

                            {/* Create Account Button */}
                            <button
                                disabled={isNotAuthenticated}
                                onClick={handleSubmit}
                                className={`w-full  text-white py-2.5 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition duration-200 flex items-center justify-center text-sm sm:text-base ${isNotAuthenticated ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-primaryHover'}`}
                            >
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                </svg>
                                Create Account
                            </button>
                        </div>

                        {/* Sign In Link */}
                        <div className="text-center mt-4 sm:mt-6">
                            <p className="text-sm text-gray-600">
                                Already have an account?{' '}
                                <Link to="/login" className="text-primary hover:text-primaryHover font-medium">
                                    Sign in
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

export default Signup;