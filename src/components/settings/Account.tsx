import React, { useState, ChangeEvent, FormEvent } from 'react';
import { AdminUserService } from '../../services/Administration/AdminUserService';

interface FormData {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

interface FormErrors {
    currentPassword?: string;
    newPassword?: string;
    confirmPassword?: string;
    server?: string;
}

const Account: React.FC = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<FormErrors>({});
    const [successMessage, setSuccessMessage] = useState<string>('');
    const [formData, setFormData] = useState<FormData>({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};
        
        // Validate current password
        if (!formData.currentPassword.trim()) {
            newErrors.currentPassword = 'Current password is required';
        }
        
        // Validate new password
        if (!formData.newPassword.trim()) {
            newErrors.newPassword = 'New password is required';
        } else if (formData.newPassword.length < 8) {
            newErrors.newPassword = 'Password must be at least 8 characters long';
        } else if (formData.newPassword === formData.currentPassword) {
            newErrors.newPassword = 'New password cannot be the same as current password';
        }
        
        // Validate confirm password
        if (!formData.confirmPassword.trim()) {
            newErrors.confirmPassword = 'Please confirm your new password';
        } else if (formData.newPassword !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const { id, value } = e.target;
        
        // Type guard to ensure id is a key of FormData
        if (id in formData) {
            setFormData(prev => ({
                ...prev,
                [id]: value
            }));
        }
        
        // Clear error for this field when user starts typing
        if (errors[id as keyof FormErrors]) {
            setErrors(prev => ({
                ...prev,
                [id]: ''
            }));
        }
        // Clear success message when user modifies form
        if (successMessage) {
            setSuccessMessage('');
        }
    };

    const handleResetPassword = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        setLoading(true);
        setSuccessMessage('');
        
        try {
            // Define the expected request body type based on your API
            interface ResetPasswordRequest {
                newPassword: string;
                currentPassword?: string; // Optional if your API supports it
            }
            
            const requestData: ResetPasswordRequest = {
                newPassword: formData.newPassword
                // currentPassword: formData.currentPassword // Include if your API requires it
            };
            
            const res = await AdminUserService.resetPassword(requestData);
            
            console.log(res);
            
            // Show success message
            setSuccessMessage('Password updated successfully!');
            
            // Clear form
            setFormData({
                currentPassword: '',
                newPassword: '',
                confirmPassword: '',
            });
            
            // Clear errors
            setErrors({});
            
        } catch (err: unknown) {
            console.error(err);
            
            // Type-safe error handling
            if (err instanceof Error) {
                setErrors(prev => ({
                    ...prev,
                    server: err.message || 'Failed to update password. Please try again.'
                }));
            } else if (typeof err === 'object' && err !== null) {
                // Handle API error response structure
                const errorObj = err as { response?: { data?: { message?: string } } };
                const errorMessage = errorObj.response?.data?.message || 'Failed to update password. Please try again.';
                
                setErrors(prev => ({
                    ...prev,
                    server: errorMessage
                }));
            } else {
                setErrors(prev => ({
                    ...prev,
                    server: 'An unexpected error occurred. Please try again.'
                }));
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            <div className="p-4 bg-white rounded-lg border">
                <h1 className="text-2xl">Account Security</h1>
                <p className="text-gray-600 mb-8 text-xs">Manage your account security settings</p>

                {/* Success Message */}
                {successMessage && (
                    <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-md text-sm">
                        {successMessage}
                    </div>
                )}

                {/* Server Error Message */}
                {errors.server && (
                    <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md text-sm">
                        {errors.server}
                    </div>
                )}

                {/* Password Update Section */}
                <form onSubmit={handleResetPassword}>
                    <h2 className="text-lg font-semibold mb-4">Password</h2>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                Current Password
                            </label>
                            <input
                                type="password"
                                id="currentPassword"
                                value={formData.currentPassword}
                                onChange={handleInputChange}
                                placeholder="Enter current password"
                                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-xs ${
                                    errors.currentPassword ? 'border-red-500' : 'border-gray-300'
                                }`}
                            />
                            {errors.currentPassword && (
                                <p className="mt-1 text-xs text-red-600">{errors.currentPassword}</p>
                            )}
                        </div>
                        <div>
                            <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                New Password
                            </label>
                            <input
                                type="password"
                                id="newPassword"
                                value={formData.newPassword}
                                onChange={handleInputChange}
                                placeholder="Enter new password"
                                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-xs ${
                                    errors.newPassword ? 'border-red-500' : 'border-gray-300'
                                }`}
                            />
                            {errors.newPassword && (
                                <p className="mt-1 text-xs text-red-600">{errors.newPassword}</p>
                            )}
                            <p className="mt-1 text-xs text-gray-500">
                                Password must be at least 8 characters long
                            </p>
                        </div>
                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                Confirm New Password
                            </label>
                            <input
                                type="password"
                                id="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                placeholder="Confirm new password"
                                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-xs ${
                                    errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                                }`}
                            />
                            {errors.confirmPassword && (
                                <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
                            )}
                        </div>
                        <button 
                            type="submit"
                            disabled={loading}
                            className={`bg-primary text-sm text-white py-2 px-4 rounded-md hover:bg-primaryHover transition duration-200 ${
                                loading ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                        >
                            {loading ? 'Updating...' : 'Update Password'}
                        </button>
                    </div>
                </form>
            </div>

            {/* Two-Factor Authentication Section */}
            <div className="p-4 bg-white rounded-lg border">
                <h2 className="text-lg font-semibold mb-4">Two-Factor Authentication</h2>
                <p className="text-gray-600 mb-4">Add an extra layer of security to your account</p>

                <div className="flex items-center justify-between mb-4">
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-medium">Enable 2FA</h3>
                            <p className="text-sm text-gray-500">Require a verification code in addition to your password</p>
                        </div>
                        <button 
                            type="button"
                            className="hover:bg-gray-100 border py-2 px-4 rounded-lg text-sm transition duration-200"
                        >
                            Setup Authenticator App
                        </button>
                    </div>

                    {/* Toggle Switch */}
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-primary transition duration-200"></div>
                        <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 transform peer-checked:translate-x-full"></span>
                    </label>
                </div>
            </div>
        </div>
    );
};

export default Account;