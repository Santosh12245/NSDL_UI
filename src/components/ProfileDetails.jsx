


// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { ArrowLeft } from 'lucide-react';

// const ProfileDetails = () => {
//     const navigate = useNavigate();

//     return (
//         <div className="p-6 bg-[#F8F9FA] min-h-screen">
//             {/* 1. Navigation / Breadcrumbs */}
//             <div className="text-[11px] text-gray-400 mb-6">
//                 User Management / <span className="text-gray-600 font-medium">User Request</span>
//             </div>

//             {/* 2. Back Button and Header */}
//             <div className="flex items-center gap-4 mb-6">
//                 <button
//                     onClick={() => navigate('/dashboard')}
//                     className="p-1 hover:bg-gray-200 rounded-full transition-colors"
//                 >
//                     <ArrowLeft size={20} className="text-gray-800" />
//                 </button>
//                 <h2 className="text-xl font-bold text-gray-800">Profile Details</h2>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                 {/* Profile Card (Left) */}
//                 <div className="bg-white p-8 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center relative">
//                     <span className="absolute top-4 right-4 bg-[#E8F5E9] text-[#2E7D32] text-[10px] font-bold px-2 py-0.5 rounded">Active</span>
//                     <div className="w-24 h-24 rounded-full bg-blue-100 mb-4 overflow-hidden border-2 border-white shadow-sm">
//                         <img src="https://ui-avatars.com/api/?name=Adeline+Ballard&background=0EA5E9&color=fff" alt="Avatar" />
//                     </div>
//                     <h3 className="text-lg font-bold text-gray-800">Adeline Ballard</h3>
//                     <p className="text-xs text-gray-400 mb-6 uppercase">User Name : Adeline</p>
//                     <div className="w-full space-y-4 text-sm border-t border-gray-50 pt-6">
//                         <div className="flex items-center gap-3 text-gray-600 font-medium font-sans">
//                             <span className="text-gray-400">✉</span> ADELINE@GMAIL.COM
//                         </div>
//                         <div className="flex items-center gap-3 text-gray-600 font-medium">
//                             <span className="text-gray-400">📞</span> +91 - 9999888800
//                         </div>
//                     </div>
//                 </div>

//                 {/* Personal Details (Right) */}
//                 <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
//                     <h4 className="font-bold text-gray-500 text-[11px] mb-6 pb-2 border-b border-gray-50 uppercase tracking-widest">Personal Details</h4>
//                     <div className="grid grid-cols-2 gap-y-10">
//                         <div>
//                             <p className="text-gray-400 text-[10px] font-bold mb-1 uppercase">PAN</p>
//                             <p className="text-sm font-semibold text-gray-800 uppercase">XXXXXX67F</p>
//                         </div>
//                         <div>
//                             <p className="text-gray-400 text-[10px] font-bold mb-1 uppercase">Aadhaar</p>
//                             <p className="text-sm font-semibold text-gray-800 uppercase">XXXX XXXX XXXX 7463</p>
//                         </div>
//                         {/* ... Add other fields like Created Date and Address here ... */}
//                     </div>
//                 </div>
//             </div>

//             {/* 3. Action Buttons Section */}
//             <div className="mt-6 bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
//                 {/* Tabs - CSS only for visual matching */}
//                 <div className="flex border-b border-gray-100 px-6">
//                     <button className="py-4 px-5 text-[11px] font-bold border-b-2 border-[#8B0000] text-[#8B0000] uppercase tracking-wide">Basic Details</button>
//                     <button className="py-4 px-5 text-[11px] font-bold text-black-100  tracking-wide">PAN Details</button>
//                     <button className="py-4 px-5 text-[11px] font-bold text-black-400  tracking-wide">Aadhar Details</button>
//                     <button className="py-4 px-5 text-[11px] font-bold text-black-400  tracking-wide">Matching Details</button>
//                     <button className="py-4 px-5 text-[11px] font-bold text-black-400  tracking-wide">Geo-Tagging Analysis</button>
//                     <button className="py-4 px-5 text-[11px] font-bold text-black-400  tracking-wide">Browser Details</button>
//                 </div>

//                 {/* Form Content Placeholder */}
//                 <div className="p-10 grid grid-cols-2 gap-x-24 gap-y-10 text-sm font-medium">
//                     <div className="flex"><span className="text-gray-400 w-24">Name :</span> <span className="text-gray-800">Adeline Ballard</span></div>
//                     <div className="flex"><span className="text-gray-400 w-24">City :</span> <span className="text-gray-800">Bhubaneswar</span></div>
//                 </div>

//                 {/* Bottom Buttons */}
//                 <div className="p-6 bg-white flex justify-end gap-6 border-t border-gray-50 items-center">
//                     <button className="text-[#8B0000] text-sm font-bold uppercase tracking-wider hover:underline">Reject</button>
//                     <button className="bg-[#4CAF50] text-white text-sm font-bold px-10 py-2.5 rounded shadow-sm hover:bg-[#43A047] uppercase tracking-wider">
//                         Approve
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ProfileDetails;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const ProfileDetails = () => {
  const navigate = useNavigate();
  // State to track the active tab
  const [activeTab, setActiveTab] = useState('Basic Details');

  const tabs = [
    'Basic Details',
    'PAN Details',
    'Aadhar Details',
    'Matching Details',
    'Geo-Tagging Analysis',
    'Browser Data'
  ];

  // Helper component to render the dynamic content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'Basic Details':
        return (
          <div className="grid grid-cols-2 gap-x-24 gap-y-10">
            <div className="flex"><span className="text-gray-400 w-24">Name :</span> <span className="text-gray-800">Adeline Ballard</span></div>
            <div className="flex"><span className="text-gray-400 w-24">City :</span> <span className="text-gray-800">Bhubaneswar</span></div>
            <div className="flex"><span className="text-gray-400 w-24">GSTIN :</span> <span className="text-gray-800">NA</span></div>
            <div className="flex"><span className="text-gray-400 w-24">State :</span> <span className="text-gray-800">Odisha</span></div>
            <div className="flex"><span className="text-gray-400 w-24">PIN :</span> <span className="text-gray-800">645683</span></div>
            <div className="flex"><span className="text-gray-400 w-24">Address :</span> <span className="text-gray-800 leading-relaxed">Plot No. E-12, SRB Tower, 11th Floor Infocity...</span></div>
          </div>
        );
      case 'PAN Details':
        return (
          <div className="flex justify-between items-start">
            <div className="space-y-6">
              <div className="flex"><span className="text-gray-400 w-32">Name :</span> <span className="text-gray-800">Adeline Ballard</span></div>
              <div className="flex"><span className="text-gray-400 w-32">PAN Number :</span> <span className="text-gray-800">XXXXXX023X</span></div>
              <div className="flex"><span className="text-gray-400 w-32">DOI :</span> <span className="text-gray-800">22-02-2025</span></div>
            </div>
            <div className="flex gap-4">
              <div className="w-48 h-28 bg-gray-200 rounded border flex items-center justify-center text-[10px] text-gray-400 italic">PAN Front Image</div>
              <div className="w-48 h-28 bg-gray-200 rounded border flex items-center justify-center text-[10px] text-gray-400 italic">PAN Back Image</div>
            </div>
          </div>
        );
      case 'Aadhar Details':
        return (
          <div className="flex justify-between items-start">
            <div className="space-y-6">
              <div className="flex"><span className="text-gray-400 w-32">Name :</span> <span className="text-gray-800">Adeline Ballard</span></div>
              <div className="flex"><span className="text-gray-400 w-32">Father Name :</span> <span className="text-gray-800">Alex Doe</span></div>
              <div className="flex"><span className="text-gray-400 w-32">Aadhaar Number:</span> <span className="text-gray-800">XXXX XXXX XXXX 7685</span></div>
            </div>
            <div className="flex gap-4">
               <div className="w-48 h-28 bg-gray-200 rounded border flex items-center justify-center text-[10px] text-gray-400 italic">Aadhaar Front</div>
               <div className="w-48 h-28 bg-gray-200 rounded border flex items-center justify-center text-[10px] text-gray-400 italic">Aadhaar Back</div>
            </div>
          </div>
        );
      case 'Geo-Tagging Analysis':
        return (
          <div className="flex justify-between">
            <div className="space-y-4">
               <div className="flex"><span className="text-gray-400 w-24">Lattitude :</span> <span className="text-gray-800">26.938474</span></div>
               <div className="flex"><span className="text-gray-400 w-24">Longitude :</span> <span className="text-gray-800">32.938474</span></div>
               <div className="flex"><span className="text-gray-400 w-24">City :</span> <span className="text-gray-800">Bhubaneswar</span></div>
            </div>
            <div className="w-64 h-32 bg-gray-100 rounded border relative overflow-hidden">
               <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs">Map View Placeholder</div>
            </div>
          </div>
        );
      case 'Browser Data':
        return (
          <div className="flex justify-between items-center">
            <div className="space-y-4">
               <div className="flex"><span className="text-gray-400 w-32">Browser :</span> <span className="text-gray-800">NA</span></div>
               <div className="flex"><span className="text-gray-400 w-32">User OS :</span> <span className="text-gray-800">NA</span></div>
               <div className="flex"><span className="text-gray-400 w-32">Cookie Enable :</span> <span className="text-gray-800">NA</span></div>
            </div>
            <div className="w-20 h-20 opacity-20">
              <img src="https://www.google.com/chrome/static/images/chrome-logo.svg" alt="Chrome" />
            </div>
          </div>
        );
      default:
        return <div className="text-gray-400 italic">Content for {activeTab} is under development.</div>;
    }
  };

  return (
    <div className="p-6 bg-[#F8F9FA] min-h-screen font-sans">
      {/* 1. Breadcrumbs */}
      <div className="text-[11px] text-gray-400 mb-6 uppercase tracking-wider">
        User Management / <span className="text-gray-600 font-medium">User Request</span>
      </div>

      {/* 2. Header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate(-1)} className="p-1 hover:bg-gray-200 rounded-full transition-all">
          <ArrowLeft size={20} className="text-gray-800" />
        </button>
        <h2 className="text-xl font-bold text-gray-800">Profile Details</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Left Profile Card */}
        <div className="bg-white p-8 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center relative">
          <span className="absolute top-4 right-4 bg-[#E8F5E9] text-[#2E7D32] text-[10px] font-bold px-2 py-0.5 rounded">Active</span>
          <div className="w-24 h-24 rounded-full bg-blue-100 mb-4 overflow-hidden border-2 border-white shadow-md">
            <img src="https://ui-avatars.com/api/?name=Adeline+Ballard&background=0EA5E9&color=fff" alt="Avatar" />
          </div>
          <h3 className="text-lg font-bold text-gray-800">Adeline Ballard</h3>
          <p className="text-xs text-gray-400 mb-6 uppercase tracking-widest">User Name : Adeline</p>
          <div className="w-full space-y-4 text-sm border-t border-gray-50 pt-6">
            <div className="flex items-center gap-3 text-gray-600 font-medium">
              <span className="text-gray-400">✉</span> ADELINE@GMAIL.COM
            </div>
            <div className="flex items-center gap-3 text-gray-600 font-medium">
              <span className="text-gray-400">📞</span> +91 - 9999888800
            </div>
          </div>
        </div>

        {/* Right Details Card */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
          <h4 className="font-bold text-gray-500 text-[11px] mb-6 pb-2 border-b border-gray-50 uppercase tracking-widest">Personal Details</h4>
          <div className="grid grid-cols-2 gap-y-10">
            <div>
              <p className="text-gray-400 text-[10px] font-bold mb-1 uppercase tracking-tighter">PAN</p>
              <p className="text-sm font-semibold text-gray-800">XXXXXX67F</p>
            </div>
            <div>
              <p className="text-gray-400 text-[10px] font-bold mb-1 uppercase tracking-tighter">Aadhaar</p>
              <p className="text-sm font-semibold text-gray-800">XXXX XXXX XXXX 7463</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-400 text-[10px] font-bold mb-1 uppercase">Address</p>
              <p className="text-sm font-semibold text-gray-700 leading-relaxed">Plot No. E-12, SRB Tower, 11th Floor Infocity, Chandaka Industrial Estate, I E, Area, Bhubaneswar, Odisha 751024</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Tabs Section */}
      <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100 px-6 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-5 text-[11px] font-bold border-b-2  tracking-wide transition-all whitespace-nowrap ${
                activeTab === tab 
                ? 'border-[#8B0000] text-[#8B0000]' 
                : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dynamic Content Area */}
        <div className="p-10 min-h-[300px]">
          {renderTabContent()}
        </div>

        {/* Bottom Actions */}
        <div className="p-6 bg-white flex justify-end gap-6 border-t border-gray-50 items-center">
          <button className="text-[#8B0000] text-sm font-bold uppercase tracking-wider hover:underline transition-all">
            Reject
          </button>
          <button className="bg-[#4CAF50] text-white text-sm font-bold px-10 py-2.5 rounded hover:bg-[#43A047] shadow-sm uppercase tracking-wider transition-all">
            Approve
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetails;