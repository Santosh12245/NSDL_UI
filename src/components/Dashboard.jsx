import React, { useState, useRef, useEffect } from 'react';
import { Download, ChevronLeft, ChevronRight, Users, Menu, Bell, ChevronDown, LayoutDashboard, FileText, ChevronUp } from 'lucide-react'; import UserRequest from './UserRequest';
import ProfileDetails from './ProfileDetails';
import UserListReport from './UserListReport'; // Import the new component
import AuditTrail from './AuditTrail';
import CreateCBCUser from './CreateCBCUser'; // Import the new component
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isUserManagementOpen, setUserManagementOpen] = useState(false);
    const [subView, setSubView] = useState('list');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();
    const handleLogout = () => {
       toast.success("Logged out successfully", { 
        position: 'top-right',
        style: { background: '#16a34a', color: '#fff' } 
    });
        setTimeout(() => {
            navigate('/');
        }, 1000);
    };


    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const renderMainContent = () => {
        // Tab: User Request
        if (activeTab === 'userRequest') {
            return subView === 'list' ? (
                <UserRequest onViewDetails={() => setSubView('details')} />
            ) : (
                <ProfileDetails onBack={() => setSubView('list')} />
            );
        }

        // Tab: User List Report
        if (activeTab === 'userListReport') {
            return <UserListReport />;
        }
        if (activeTab === 'auditTrail') {
            return <AuditTrail />;
        }
        if (activeTab === 'createCbcUser') {
            return <CreateCBCUser />; // Make sure you import this component
        }

        // Default: Dashboard Home
        return (
            <div className="p-8 h-full relative" style={{
                backgroundImage: `url("https://bankpratinidhiuat.nsdlbank.co.in/pictures/assets/nsdl_watermark.png")`,
                backgroundPosition: 'center',
                // backgroundRepeat: 'no-repeat',
                backgroundSize: 'contain' // Use 'cover' if you want it to fill the whole screen
            }}>
                <h2 className="text-xl font-bold text-gray-800 mb-8 uppercase tracking-wide">Dashboard</h2>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">Welcome to NSDL</h3>
                    <p className="text-gray-500 text-sm">Banking made easy - JUST IN A JIFFY ·</p>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-sans">
            {/* Header */}
            <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-20">
                <div className="flex items-center gap-4">
                    <div className="w-48">
                        <img src="https://bankpratinidhiuat.nsdlbank.co.in/pictures/assets/bank.png" alt="NSDL Bank" className="h-8 object-contain" />
                    </div>
                    <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Menu size={20} className="text-gray-600" />
                    </button>
                </div>
                <div className="flex items-center gap-6">
                    <div className="relative">
                        <Bell size={22} className="text-gray-600" />
                        <span className="absolute -top-2 -right-2 bg-[#8B0000] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">9</span>
                    </div>
                    <div className="flex items-center gap-3 cursor-pointer group">
                        {/* <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200">
                            <img src="https://ui-avatars.com/api/?name=Stebin+Ben&background=random" alt="User" />
                        </div> */}
                        {/* <div className="flex items-center gap-1">
                            <span className="text-sm font-medium text-gray-700">Stebin Ben</span>
                            <ChevronDown size={14} className="text-gray-500" />
                        </div> */}

                        {/* Profile Section */}
                        <div className="relative" ref={dropdownRef}>
                            <div
                                className="flex items-center gap-3 cursor-pointer group"
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)} // ADDED THIS TRIGGER
                            >
                                <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200">
                                    <img src="https://ui-avatars.com/api/?name=Stebin+Ben&background=random" alt="User" />
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="text-sm font-medium text-gray-700">Stebin Ben</span>
                                    <ChevronDown
                                        size={14}
                                        className={`text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                                    />
                                </div>
                            </div>

                            {/* Dropdown Menu */}
                            {isDropdownOpen && (
                                <div className="absolute right-0 mt-3 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-[250] animate-in fade-in zoom-in duration-150">
                                    <button className="w-full flex items-center gap-4 px-5 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                                        <Users size={18} className="text-gray-500" />
                                        <span className="font-medium text-[15px]">Profile</span>
                                    </button>

                                    <div className="h-[1px] bg-gray-100 mx-4" />

                                    <button className="w-full flex items-center gap-4 px-5 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                                        {/* Fixed the missing "Key" import/icon if necessary */}
                                        <FileText size={18} className="text-gray-500" />
                                        <span className="font-medium text-[15px]">Change Password</span>
                                    </button>

                                    <div className="h-[1px] bg-gray-100 mx-4" />

                                    <button
                                        onClick={handleLogout} // ADDED LOGOUT FUNCTION
                                        className="w-full flex items-center gap-4 px-5 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                                    >
                                        <ChevronRight size={18} className="text-gray-500" />
                                        <span className="font-medium text-[15px]">Logout</span>
                                    </button>
                                </div>
                            )}
                        </div>

                    </div>

                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <aside className={`${isSidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 bg-white border-r border-gray-200 flex flex-col overflow-hidden`}>
                    <nav className="flex-1 py-4">
                        <div className="px-3 mb-1">
                            <div
                                onClick={() => setActiveTab('dashboard')}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-md cursor-pointer transition-colors ${activeTab === 'dashboard' ? 'bg-[#FFF5F5] text-[#8B0000] border-r-4 border-[#8B0000] font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
                            >
                                <LayoutDashboard size={18} />
                                <span className="text-sm">Dashboard</span>
                            </div>
                        </div>

                        <div className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Widgets</div>

                        <div className="px-3 mb-1">
                            <div
                                onClick={() => setUserManagementOpen(!isUserManagementOpen)}
                                className="flex items-center justify-between px-3 py-2.5 rounded-md text-gray-600 hover:bg-gray-50 cursor-pointer"
                            >
                                <div className="flex items-center gap-3">
                                    <Users size={18} />
                                    <span className="text-sm font-medium">User Management</span>
                                </div>
                                {isUserManagementOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </div>

                            {isUserManagementOpen && (
                                <div className="mt-1 space-y-1">
                                    <div
                                        onClick={() => {
                                            setActiveTab('userRequest');
                                            setSubView('list');
                                        }}
                                        className={`pl-11 pr-3 py-2 text-xs cursor-pointer rounded-md transition-all ${activeTab === 'userRequest' ? 'text-[#8B0000] bg-[#FFF5F5] font-bold border-r-4 border-[#8B0000]' : 'text-gray-500 hover:bg-gray-50'}`}
                                    >
                                        User Request
                                    </div>
                                    <div
                                        onClick={() => {
                                            setActiveTab('createCbcUser');
                                            setSubView('list');
                                        }}
                                        className={`pl-11 pr-3 py-2 text-xs cursor-pointer rounded-md transition-all ${activeTab === 'createCbcUser' ? 'text-[#8B0000] bg-[#FFF5F5] font-bold border-r-4 border-[#8B0000]' : 'text-gray-500 hover:bg-gray-50'}`}
                                    >
                                        create CBC User
                                    </div>
                                    <div
                                        onClick={() => setActiveTab('userListReport')}
                                        className={`pl-11 pr-3 py-2 text-xs cursor-pointer rounded-md transition-all ${activeTab === 'userListReport' ? 'text-[#8B0000] bg-[#FFF5F5] font-bold border-r-4 border-[#8B0000]' : 'text-gray-500 hover:bg-gray-50'}`}
                                    >
                                        User List Report
                                    </div>
                                </div>
                            )}
                        </div>
                        {/* <div className="px-3 mb-1">
                            <div className="flex items-center gap-3 px-3 py-2.5 rounded-md text-gray-600 hover:bg-gray-50 cursor-pointer">
                                <FileText size={18} />
                                <span className="text-sm font-medium">Audit Trail</span>
                            </div>
                        </div> */}
                        {/* 3. Update Audit Trail Sidebar Item */}
                        <div className="px-3 mb-1">
                            <div
                                onClick={() => setActiveTab('auditTrail')} // Set active tab on click
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-md cursor-pointer transition-colors ${activeTab === 'auditTrail'
                                    ? 'bg-[#FFF5F5] text-[#8B0000] border-r-4 border-[#8B0000] font-semibold'
                                    : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <FileText size={18} />
                                <span className="text-sm font-medium">Audit Trail</span>
                            </div>
                        </div>
                    </nav>
                </aside>

                {/* Content Area */}
                <main className="flex-1 overflow-y-auto bg-[#F8F9FA]">
                    {renderMainContent()}
                </main>
            </div>
        </div>
    );
};

export default Dashboard;