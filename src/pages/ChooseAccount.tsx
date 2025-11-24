import React from 'react';
import { Users, Settings, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ChooseAccount = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="max-w-4xl w-full">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-semibold text-gray-900 mb-4">
                        Welcome to Gapdesk Platform
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Select the account type that matches your role
                    </p>
                </div>

                {/* Account Type Cards */}
                <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                    {/* Admin Card */}
                    <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-shadow">
                        <div className="text-center mb-6">
                            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Settings className="w-10 h-10 text-primary" />
                            </div>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Admin</h2>
                            <p className="text-gray-600 leading-relaxed">
                                Manage the system, view reports, and oversee operations
                            </p>
                        </div>

                        <div className="space-y-3 mb-8">
                            <div className="flex items-center text-gray-700">
                                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                                <span>Access detailed reports and analytics</span>
                            </div>
                            <div className="flex items-center text-gray-700">
                                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                                <span>Manage service requests</span>
                            </div>
                            <div className="flex items-center text-gray-700">
                                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                                <span>Monitor system performance</span>
                            </div>
                            <div className="flex items-center text-gray-700">
                                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                                <span>Configure system settings</span>
                            </div>
                        </div>

                        <button className="w-full bg-primary text-white py-3 px-6 rounded-xl font-medium flex items-center justify-center hover:bg-primaryHover transition-colors" onClick={() => navigate('/login')}>
                            Continue as Admin
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </button>
                    </div>

                    {/* User Card */}
                    <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-shadow">
                        <div className="text-center mb-6">
                            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Users className="w-10 h-10 text-primary" />
                            </div>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-2">User</h2>
                            <p className="text-gray-600 leading-relaxed">
                                Access your dashboard, create tickets, and manage complaints
                            </p>
                        </div>

                        <div className="space-y-3 mb-8">
                            <div className="flex items-center text-gray-700">
                                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                                <span>Create and track support tickets</span>
                            </div>
                            <div className="flex items-center text-gray-700">
                                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                                <span>Submit complaints to admin</span>
                            </div>
                            <div className="flex items-center text-gray-700">
                                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                                <span>View resolved cases</span>
                            </div>
                            <div className="flex items-center text-gray-700">
                                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                                <span>Access personal settings</span>
                            </div>
                        </div>

                        <button className="w-full bg-primary text-white py-3 px-6 rounded-xl font-medium flex items-center justify-center hover:bg-primaryHover transition-colors">
                            Continue as User
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChooseAccount;