import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  Ticket,
  BookOpen,
  Users,
  Phone,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  X,
  UserCog,
  LogOut
} from 'lucide-react';
import { useAuth } from '../context/useAuth';

interface SidebarProps {
  isMobileSidebarOpen: boolean;
  toggleMobileSidebar: () => void;
  setIsCollapsed: (isCollapsed: boolean) => void;
  isCollapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobileSidebarOpen, toggleMobileSidebar, setIsCollapsed, isCollapsed }) => {
  const { logout, user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(user?.role === 'SuperAdmin');
  const [logoutModal, setLogoutModal] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  // console.log(user)

  const navigationItems = [
    { name: "Dashboard", icon: Home, path: "/dashboard" },
    { name: "Tickets", icon: Ticket, path: "/tickets" },
    { name: "Knowledge Base", icon: BookOpen, path: "/knowledge-base" },
    { name: "Support Team", icon: Users, path: "/support-team" },
    { name: "Call Center", icon: Phone, path: "/call-center" },
    { name: "Reports", icon: FileText, path: "/reports" },
    { name: "Administration", icon: UserCog, path: "/administration" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  // Close mobile sidebar when route changes
  useEffect(() => {
    if (isMobileSidebarOpen) {
      toggleMobileSidebar();
    }
  }, [location.pathname]);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  // Determine sidebar state based on mobile and desktop views
  const isSidebarOpen = window.innerWidth >= 1024 ? !isCollapsed : isMobileSidebarOpen;
  const isMobileView = window.innerWidth < 1024;

  const handleLogout = () => {
    navigate('/login')
    logout();
  }

  return (
    <div className={`
      bg-white h-screen flex flex-col border-r border-gray-200 fixed z-50
      transition-all duration-300 ease-in-out
      ${isMobileView ?
        (isMobileSidebarOpen ? 'translate-x-0 w-[15rem]' : '-translate-x-full w-20') :
        (isCollapsed ? 'w-20' : 'w-[15rem]')
      }
    `}>
      {/* Collapse/Expand Button (Desktop only) */}
      {!isMobileView && (
        <button
          onClick={toggleCollapse}
          className="absolute -right-3 top-6 bg-white rounded-full border border-gray-200 p-1 shadow-sm hover:bg-gray-100 z-10"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      )}

      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className={`flex items-center space-x-2 mb-4 ${!isSidebarOpen && 'justify-center'}`}>
          <div className="w-8 h-8 border-2 border-primary rounded-full flex items-center justify-center">
            <span className="text-primary text-sm font-bold">?</span>
          </div>
          {isSidebarOpen && <span className="text-lg font-medium text-gray-900">Gapdesk</span>}

          {isMobileSidebarOpen && <X className='w-4 h-4 absolute top-4 right-4 cursor-pointer' onClick={toggleMobileSidebar} />}
        </div>

        {/* Admin Toggle - Only show when sidebar is open */}
        {isSidebarOpen && (
          <div className="flex items-center justify-between">
            {/* <span className="text-xs text-gray-600">Admin</span> */}
            <span className={`text-xs ${user?.role === 'Employee' ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>Employee</span>
            <div className="flex items-center mx-2">
              <button
                // onClick={() => setIsAdmin(!isAdmin)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${user?.role === 'GapDeskAdmin' ? 'bg-primary' : 'bg-gray-300'
                  }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${user?.role === 'GapDeskAdmin' ? 'translate-x-6' : 'translate-x-1'
                    }`}
                />
              </button>
            </div>
            <span className={`text-xs ${user?.role === 'GapDeskAdmin' ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
              Admin
            </span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = sessionStorage.getItem('navPath') === item.path || location.pathname === item.path;

            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`
                    w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm text-left transition-colors
                    ${isActive ? 'bg-primary text-white' : 'text-gray-700 hover:bg-gray-100'}
                    ${!isSidebarOpen && 'justify-center'}
                  `}
                  title={!isSidebarOpen ? item.name : ''}
                  onClick={() => sessionStorage.setItem('navPath', item.path)}
                >
                  <Icon className="w-5 h-5" />
                  {isSidebarOpen && <span className="font-medium">{item.name}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className={`px-4 py-2 border-t border-gray-200 space-y-2 ${!isSidebarOpen && 'flex justify-center'}`}>
        <div className={`flex items-center ${isSidebarOpen ? 'space-x-2' : 'flex-col space-y-2'}`}>
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">{user?.fullName.split(' ')[0][0]}{user?.fullName.split(' ')[1][0]}</span>
          </div>
          {isSidebarOpen && (
            <div>
              <div className="text-sm font-medium text-gray-900">{user?.fullName}</div>
              <div className="text-xs text-gray-500">{user?.role}</div>
            </div>
          )}
          <div>
            <button className="border border-[#FAC5C5] bg-[#FDECEC] hover:bg-[#FAC5C5] rounded-lg py-1.5 px-2 flex items-center gap-1 transition-colors"
              onClick={() => setLogoutModal(true)}
            >
              <LogOut className="w-4 h-4 cursor-pointer" />
            </button>
          </div>
        </div>

        {logoutModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-96">
              <h2 className="text-lg font-semibold mb-4">Log out</h2>
              <p className="mb-4">
                Are you sure you want to log out?
              </p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setLogoutModal(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md"
                >
                  Cancel
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500 hover:bg-red-700 text-white rounded-md"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;