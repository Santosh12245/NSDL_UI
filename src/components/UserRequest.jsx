import React from 'react';
import { Search, ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // 1. Import this

const UserRequest = ({onViewDetails}) => {
  const data = [
    { id: 1, firstName: "Krishna", lastName: "Das", userName: "SP028", mobile: "809829919", email: "Krishna@gmail.com", role: "Maker", date: "19/06/2024", status: "Active" },
    { id: 2, firstName: "Krishna", lastName: "Das", userName: "SP028", mobile: "809829919", email: "Krishna@gmail.com", role: "Maker", date: "19/06/2024", status: "Active" },
    { id: 3, firstName: "Krishna", lastName: "Das", userName: "SP028", mobile: "809829919", email: "Krishna@gmail.com", role: "Maker", date: "19/06/2024", status: "Active", checked: true },
  ];

  return (
    <div className="p-6">
      {/* Breadcrumbs */}
      <div className="text-xs text-gray-400 mb-4">
        User Management / <span className="text-gray-600 font-medium">User Request</span>
      </div>

      <h2 className="text-xl font-bold text-gray-800 mb-6">User Request</h2>

      {/* Filters Section */}
      <div className="bg-white p-6 rounded-t-lg border-x border-t border-gray-100">
        <div className="flex items-center gap-8 mb-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="searchType" className="accent-[#8B0000]" />
            <span className="text-sm text-gray-700">Search by Date Range</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="searchType" defaultChecked className="accent-[#8B0000]" />
            <span className="text-sm text-gray-700">Search by User Name</span>
          </label>
        </div>

        <div className="relative max-w-xs">
          <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
            <Search size={16} />
          </span>
          <input 
            type="text" 
            placeholder="Search User Name" 
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white overflow-hidden border border-gray-100 rounded-b-lg shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#FAFAFA] text-[#4F4F4F] text-xs font-semibold uppercase tracking-wider border-b border-gray-100">
              <th className="px-6 py-4 w-12"><input type="checkbox" className="rounded" /></th>
              <th className="px-4 py-4">First Name</th>
              <th className="px-4 py-4">Last Name</th>
              <th className="px-4 py-4">User Name</th>
              <th className="px-4 py-4">Mobile No.</th>
              <th className="px-4 py-4">Email ID</th>
              <th className="px-4 py-4">Role</th>
              <th className="px-4 py-4">Date Created</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-600">
            {data.map((row) => (
              <tr key={row.id} className={`border-b border-gray-50 hover:bg-gray-50 ${row.checked ? 'bg-[#FFF9F9]' : ''}`}>
                <td className="px-6 py-4">
                  <input type="checkbox" defaultChecked={row.checked} className="accent-[#8B0000]" />
                </td>
                <td className="px-4 py-4">{row.firstName}</td>
                <td className="px-4 py-4">{row.lastName}</td>
                <td className="px-4 py-4 font-medium">{row.userName}</td>
                <td className="px-4 py-4">{row.mobile}</td>
                <td className="px-4 py-4">{row.email}</td>
                <td className="px-4 py-4">{row.role}</td>
                <td className="px-4 py-4">{row.date}</td>
                <td className="px-4 py-4">
                  <span className="px-2 py-1 bg-[#E8F5E9] text-[#2E7D32] text-[10px] font-bold rounded">
                    {row.status}̥
                  </span>
                </td>
                <td className="px-4 py-4">
              <button 
                onClick={onViewDetails} // Use the prop function, NOT navigate
                className="text-[#8B0000] font-bold text-xs hover:underline"
              >
                View Details
              </button>
            </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="px-6 py-4 bg-white flex items-center justify-between border-t border-gray-100">
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              Row per page
              <select className="border border-gray-200 rounded px-1 py-1 outline-none">
                <option>3</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              Go to <input type="text" defaultValue="9" className="w-8 border border-gray-200 rounded px-1 py-1 text-center outline-none" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-1.5 border border-gray-200 rounded text-gray-400"><ChevronLeft size={16}/></button>
            <button className="px-3 py-1 border border-gray-200 rounded text-xs">1</button>
            <span className="text-gray-400">...</span>
            <button className="px-3 py-1 border border-gray-200 rounded text-xs">4</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-xs">5</button>
            <button className="px-3 py-1 border border-[#8B0000] text-[#8B0000] font-bold rounded text-xs bg-[#FFF5F5]">6</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-xs">7</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-xs">8</button>
            <span className="text-gray-400">...</span>
            <button className="px-3 py-1 border border-gray-200 rounded text-xs">50</button>
            <button className="p-1.5 border border-gray-200 rounded text-gray-600"><ChevronRight size={16}/></button>
          </div>
        </div>
      </div>
    </div>
  );
};



export default UserRequest;


