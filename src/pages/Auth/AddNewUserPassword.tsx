/* eslint-disable no-unused-vars */
import axios, { AxiosError } from 'axios';
import React, { useEffect, useState } from 'react';
import { FaEnvelope, FaLock, FaCheck } from 'react-icons/fa';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { createNewUserPassword } from '../../services/Auth/UserAuthService';
// import imageAsset from '../../assets/imageAsset';

interface FormData {
    email: string;
    password: string;
}

interface FormErrors {
    email?: string;
    password?: string;
}

const AddNewUserPassword = () => {
    // const baseUrl: string = import.meta.env.VITE_API_BASE_URL;
    const [searchParams] = useSearchParams();
    const emailFromParams = searchParams.get('email') || '';

    const [formData, setFormData] = useState<FormData>({
        email: emailFromParams,
        password: '',
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [success, setSuccess] = useState<boolean>(false);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [submitError, setSubmitError] = useState<string>('');
    const navigate = useNavigate();

    // Update email if search params change
    useEffect(() => {
        if (emailFromParams) {
            setFormData(prev => ({
                ...prev,
                email: emailFromParams
            }));
        }
    }, [emailFromParams]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear errors when user types
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
        if (submitError) setSubmitError('');
    };

    const validate = (): FormErrors => {
        const newErrors: FormErrors = {};

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        return newErrors;
    };

    // Mock API service function - replace with your actual service
    // const addNewUserPassword = async (data: FormData): Promise<any> => {
    //     // Replace this with your actual API call
    //     return new Promise((resolve) => {
    //         setTimeout(() => {
    //             resolve({
    //                 success: true,
    //                 message: 'Password set successfully',
    //                 data: { id: '123' }
    //             });
    //         }, 1000);
    //     });
    // };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        function extractDomain(email: string) {
            if (!email.includes('@')) {
                return 'Invalid email';
            }

            return email.split('@')[1];
        }
        const domain = extractDomain(formData.email);

        setIsSubmitting(true);
        try {
            const res = await createNewUserPassword(formData, domain);

            if (res.success === false) {
                toast.error(res.message);
                setSubmitError(res.message);
            } else {
                setSubmitError('');
                setSuccess(true);
                toast.success('Password set successfully!');
                // Navigate to login or another appropriate page
                navigate('/login');
            }
        } catch (error) {
            const axiosError = error as AxiosError;
            console.log(axiosError);
            if (axiosError.response?.status === 401) {
                setSubmitError('Invalid credentials. Please try again.');
            } else {
                setSubmitError('Server error. Please try again.');
            }
            toast.error('Failed to set password. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const validation = !formData.email || !formData.password || formData.password.length < 6;

    return (
        <div className="flex items-center justify-center">
            <div className="md:w-1/2 h-[100dvh] grid place-items-center bg-white overflow-y-auto p-12">
                <div className="w-full max-w-lg">
                    <div className="text-center mb-8 flex flex-col items-center">
                        {/* <img src={imageAsset.loginlogo} alt="logo" className="w-18" /> */}
                        <h1 className="text-2xl font-semibold text-gray-800">Set Password</h1>
                        <p className="text-gray-600 mt-2">Create your account password</p>
                    </div>

                    {submitError && (
                        <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">{submitError}</div>
                    )}

                    {success && (
                        <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg flex items-center">
                            <FaCheck className="mr-2" />
                            Password set successfully!
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <FaEnvelope className="text-gray-400" />
                                </div>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    readOnly
                                    className="pl-10 w-full rounded-lg border border-gray-200 outline-none focus:border-primary py-2 px-4 bg-gray-100 cursor-not-allowed"
                                    placeholder="your@email.com"
                                />
                            </div>
                            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <FaLock className="text-gray-400" />
                                </div>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className={`pl-10 w-full rounded-lg border ${errors.password ? "border-red-500" : "border-gray-200"
                                        } outline-none focus:border-primary py-2 px-4`}
                                    placeholder="Enter your password"
                                />
                            </div>
                            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={validation || isSubmitting}
                            className={`w-full flex items-center justify-center ${validation ? "bg-gray-300" : "bg-primary hover:bg-primaryHover"
                                } text-white font-medium py-2 px-4 rounded-lg transition duration-200 ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                                }`}
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Setting Password...
                                </>
                            ) : 'Set Password'}
                        </button>
                    </form>

                    <div className='flex justify-center mt-2'>
                        <Link
                            to={'/login'}
                            className={`text-primary hover:text-primaryHover transition duration-200 ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                                }`}
                        >
                            Back to login
                        </Link>
                    </div>
                </div>
            </div>

            <div className="w-1/2 h-screen lg:flex items-center justify-center bg-primary hidden md:block">
                <div className="text-white text-center">
                    <div className="mb-8">
                        <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg
                                className="w-16 h-16 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                />
                            </svg>
                        </div>
                        <h2 className="text-3xl font-bold mb-2">Welcome to the Team</h2>
                        <p className="text-lg opacity-90">Set your password to get started</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddNewUserPassword