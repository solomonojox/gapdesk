import React, { useState } from 'react'
import GeneralSettings from '../components/administration/GeneralSettings'
import { useNavigate } from 'react-router-dom';
import { FileText, Settings, Settings2, TriangleAlert, Users } from 'lucide-react';
import UserManagement from '../components/administration/UserManagement';
import IssueCategories from '../components/administration/IssueCategories';
import IssueTypes from '../components/administration/IssueTypes';
import PriorityMatrix from '../components/administration/PriorityMatrix';
import RolesAndPermissions from '../components/administration/RolesAndPermissions';

const Administration = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState(sessionStorage.getItem('administrationTabs') || 'User Management');

    const tabs = [
        { label: "User Management", icon: Users },
        { label: "Issue Categories", icon: Settings },
        { label: "Priority Matrix", icon: TriangleAlert },
        { label: "Issue Types", icon: FileText },
        { label: "General Settings", icon: Settings2 },
        { label: "Roles & Permissions", icon: Users },
    ];

    const handleSetActiveTab = (tab: string) => {
        setActiveTab(tab);
        sessionStorage.setItem("administrationTabs", tab);
    };

    return (
        <div className='p-4 space-y-4'>
            {/* Responsive scrollable tabs */}
            <div className="flex overflow-x-auto p-1 bg-gray-50 rounded-lg scrollbar-hide">
                {tabs.map((tab, idx) => (
                    <button
                        key={idx}
                        className={`flex-shrink-0 min-w-max flex items-center justify-center gap-2 px-4 py-2 text-sm rounded-t-lg text-gray-500 ${activeTab === tab.label ? "bg-primary text-white" : ""
                            }`}
                        onClick={() => handleSetActiveTab(tab.label)}
                    >
                        <tab.icon className="h-4 w-4" />
                        {tab.label}
                    </button>
                ))}
            </div>


            {activeTab === 'User Management' && <UserManagement />}
            {activeTab === 'Issue Categories' && <IssueCategories />}
            {activeTab === 'Issue Types' && <IssueTypes />}
            {activeTab === 'Priority Matrix' && <PriorityMatrix />}
            {activeTab === 'General Settings' && <GeneralSettings />}
            {activeTab === 'Roles & Permissions' && <RolesAndPermissions />}
        </div>
    )
}

export default Administration
