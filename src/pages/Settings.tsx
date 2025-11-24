import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Profile from '../components/settings/Profile';
import Account from '../components/settings/Account';
import Notifications from '../components/settings/Notifications';
import Preferences from '../components/settings/Preferences';
import { User, Settings2, Bell, Settings } from 'lucide-react';

const SettingsTab = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState(sessionStorage.getItem('settingsTabs') || 'Profile');
    const tabs = [
        { label: "Profile", icon: User },
        { label: "Account", icon: Settings },
        { label: "Notifications", icon: Bell },
        { label: "Preferences", icon: Settings2 },
    ];

    const handleSetActiveTab = (tab: string) => {
        setActiveTab(tab);
        sessionStorage.setItem("settingsTabs", tab);
    };

    return (
        <div className="p-4 space-y-4">
            {/* Tabs with updated counts */}
            <div className="flex p-1 bg-gray-100 rounded-lg">
                {tabs.map((tab, idx) => (
                    <button
                        key={idx}
                        className={`flex-1 py-1 text-sm rounded-lg text-gray-500 ${activeTab === tab.label ? "bg-primary text-white" : ""
                            } first:ml-0 last:mr-0`}
                        onClick={() => handleSetActiveTab(tab.label)}
                    >
                        <span className="flex items-center justify-center gap-2">
                            <tab.icon className="h-4 w-4" />
                            {tab.label}
                        </span>
                    </button>
                ))}
            </div>

            {activeTab === 'Profile' && <Profile />}
            {activeTab === 'Account' && <Account />}
            {activeTab === 'Notifications' && <Notifications />}
            {activeTab === 'Preferences' && <Preferences />}
        </div>
    )
}

export default SettingsTab