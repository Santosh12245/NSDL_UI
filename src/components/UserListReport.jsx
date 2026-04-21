import React from 'react';
import { Download, ChevronLeft, ChevronRight, MoreHorizontal, Users } from 'lucide-react';
import CustomSelect from './logic/CustomSelect';

const UserListReport = () => {
    const data = [
        { userName: 'Carson Darrin', type: 'Maker', first: 'Krishna', last: 'Das', created: '19/06/2024', createdBy: 'Carson', updated: '19/06/2024', updatedBy: 'Carson', Mobile: '1234567890', Email: 'krishna@gmail.com', parentUser: 'Ashy Handgun', CBC: 'CBC Name', MDS: 'MDS Name', DS: 'DS Name', Address: '123 Street, City', Role: 'Admin', Status: 'Active' },
        { userName: 'Ashy Handgun', type: 'Maker', first: 'Krishna', last: 'Das', created: '19/06/2024', createdBy: 'Ashy', updated: '19/06/2024', updatedBy: 'Ashy', Mobile: '0987654321', Email: 'ashy@gmail.com', parentUser: 'Carson Darrin', CBC: 'CBC Name', MDS: 'MDS Name', DS: 'DS Name', Address: '456 Avenue, Town', Role: 'User', Status: 'Active' },
        { userName: 'Ashy Handgun', type: 'Maker', first: 'Krishna', last: 'Das', created: '19/06/2024', createdBy: 'Ashy', updated: '19/06/2024', updatedBy: 'Ashy', Mobile: '1111111111', Email: 'ashy@gmail.com', parentUser: 'Carson Darrin', CBC: 'CBC Name', MDS: 'MDS Name', DS: 'DS Name', Address: '789 Boulevard, Village', Role: 'User', Status: 'Active' },
    ];

    return (
        <div className="p-6">
            <div className="text-xs text-gray-500 mb-4">
                User Management / <span className="font-semibold text-gray-700">User List Report</span>
            </div>

            <h2 className="text-xl font-bold text-gray-800 mb-6">User List Report</h2>

            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                {/* Filters Row */}
                <div className="p-5 flex flex-wrap items-center justify-between gap-4 border-b border-gray-50">
                    <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="searchType" defaultChecked className="accent-[#8B0000]" />
                            <span className="text-sm text-gray-700">Search by Date Range</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="searchType" className="accent-[#8B0000]" />
                            <span className="text-sm text-gray-700">Search by User Name</span>
                        </label>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center border border-gray-200 rounded px-3 py-1.5 bg-white">
                            <input type="text" placeholder="Start date" className="text-sm outline-none w-24" />
                            <span className="mx-2 text-gray-400">→</span>
                            <input type="text" placeholder="End date" className="text-sm outline-none w-24" />
                        </div>
                        {/* <select className="border border-black-200 rounded px-3 py-1.5 text-sm text-black-600 outline-none">
                            <option>User Type</option>
                            <option>CBC</option>
                            <option>CBC Maker</option>
                            <option>MDS</option>
                            <option>DS</option>
                            <option>Agent</option>
                        </select> */}
                        <CustomSelect />
                        <select className="border border-gray-200 rounded px-3 py-1.5 text-sm text-gray-600 outline-none">
                            <option>Status</option>
                        </select>
                        <button className="bg-[#8B0000] text-white px-4 py-2 rounded flex items-center gap-2 text-sm font-medium hover:bg-red-900 transition-colors">
                            <Download size={16} />
                            Download Sample File
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[#F8F9FA] border-b border-gray-100">
                            <tr>
                                <th className="p-4"><input type="checkbox" className="rounded" /></th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">User Name</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">User Type</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">First Name</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">Last Name</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">Date Created</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">Created By</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">Updated Date</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">Updated By</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">Mobile No.</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">Email Id</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">Parent Username</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">CBC Name</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">MDS Name </th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">DS Name</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">Address</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">Role</th>
                                <th className="p-4 text-xs font-bold text-gray-500  tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {data.map((row, idx) => (
                                // <tr key={idx} className={`${idx === 2 ? 'bg-[#FFF5F5]' : ''} hover:bg-gray-50`}>
                                <tr>
                                    <td className="p-4"><input type="checkbox" className="rounded accent-[#8B0000]" /></td>
                                    <td className="p-4 flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                                            <Users size={16} />
                                        </div>
                                        <span className="text-sm font-medium text-gray-700">{row.userName}</span>
                                    </td>
                                    <td className="px-7 text-sm text-gray-600">{row.type}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.first}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.last}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.created}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.createdBy}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.updated}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.updatedBy}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.Mobile}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.Email}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.parentUser}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.CBC}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.MDS}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.DS}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.Address}</td>
                                    <td className="px-7 text-sm text-gray-600">{row.Role}</td>
                                    <td className="px-7 py-4">
                                        <span className="px-2 py-1 bg-[#E8F5E9] text-[#2E7D32] text-[10px] font-bold rounded">
                                            {row.Status}̥
                                        </span>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination (Simplified to match image) */}
                <div className="p-4 flex items-center justify-between border-t border-gray-50 bg-white">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                            Row per page
                            <select className="border rounded px-1 py-1 outline-none"><option>3</option></select>
                        </div>
                        <div className="flex items-center gap-2">
                            Go to
                            <input type="text" defaultValue="9" className="w-10 border rounded px-2 py-1 outline-none text-center" />
                        </div>
                    </div>
                    <div className="flex items-center gap-1">
                        <button className="p-2 border rounded hover:bg-gray-50 text-gray-400"><ChevronLeft size={16} /></button>
                        <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">1</button>
                        <span className="px-2 text-gray-400">...</span>
                        <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">4</button>
                        <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">5</button>
                        <button className="px-3 py-1 text-sm border border-[#8B0000] text-[#8B0000] font-bold rounded bg-[#FFF5F5]">6</button>
                        <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">7</button>
                        <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">8</button>
                        <span className="px-2 text-gray-400">...</span>
                        <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">50</button>
                        <button className="p-2 border rounded hover:bg-gray-50 text-gray-600"><ChevronRight size={16} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserListReport;