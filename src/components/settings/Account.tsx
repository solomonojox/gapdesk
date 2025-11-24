import React from 'react';

const Account = () => {
    return (
        <div className="space-y-4">
            <div className=" p-4 bg-white rounded-lg border">
                <h1 className="text-2xl">Account Security</h1>
                <p className="text-gray-600 mb-8 text-xs">Manage your account security settings</p>

                {/* Password Update Section */}
                <div>
                    <h2 className="text-lg font-semibold mb-4">Password</h2>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                Current Password
                            </label>
                            <input
                                type="password"
                                id="currentPassword"
                                placeholder="Enter current password"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-xs"
                            />
                        </div>
                        <div>
                            <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                New Password
                            </label>
                            <input
                                type="password"
                                id="newPassword"
                                placeholder="Enter new password"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-xs"
                            />
                        </div>
                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                Confirm New Password
                            </label>
                            <input
                                type="password"
                                id="confirmPassword"
                                placeholder="Confirm new password"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-xs"
                            />
                        </div>
                        <button className="bg-primary text-sm text-white py-2 px-4 rounded-md hover:bg-primaryHover transition duration-200">
                            Update Password
                        </button>
                    </div>
                </div>

            </div>

            {/* Two-Factor Authentication Section */}
            <div className=" p-4 bg-white rounded-lg border">
                <h2 className="text-lg font-semibold mb-4">Two-Factor Authentication</h2>
                <p className="text-gray-600 mb-4">Add an extra layer of security to your account</p>

                <div className="flex items-center justify-between mb-4">
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-medium">Enable 2FA</h3>
                            <p className="text-sm text-gray-500">Require a verification code in addition to your password</p>
                        </div>
                        <button className="hover:bg-gray-100 border py-2 px-4 rounded-lg text-sm transition duration-200">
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