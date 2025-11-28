import React from 'react';
import { Menu, Bell, HelpCircle, User } from 'lucide-react';
import { useAuth } from '../context/useAuth';

const Topbar = ({ toggleMobileSidebar }: any) => {
  const { user } = useAuth();
  // console.log(user);

  return (
    <div className="bg-white border-b border-gray-200 p-2 flex justify-between items-center z-50">
      {/* Mobile menu button (shows on all screens - we'll hide it on desktop with CSS) */}
      <button
        onClick={toggleMobileSidebar}
        className="text-gray-500 hover:text-gray-700 focus:outline-none lg:hidden"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Right side icons */}
      <div className="flex items-center space-x-4 ml-auto">
        <button className="text-gray-500 hover:text-gray-700 relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="text-gray-500 hover:text-gray-700">
          <HelpCircle className="w-5 h-5" />
        </button>
        <button className="text-white hover:text-gray-200 bg-primary rounded-full p-2 w-10 h-10">
          {user?.fullName.split(' ')[0][0]}{user?.fullName.split(' ')[1][0]}
        </button>
      </div>
    </div>
  );
};

export default Topbar;