import React from 'react';
import { Download, ChevronLeft, ChevronRight, Search, Calendar } from 'lucide-react';

const AuditTrail = () => {
    const data = [
        { field: 'Maker', userName: 'Krishna', userId: 'CBC', admin: 'Carson Darrin', adminId: 'Das', created: '19/06/2024', updated: '19/06/2024', operation: '809829919' },
        { field: 'Maker', userName: 'Krishna', userId: 'CBC', admin: 'Ashy Handgun', adminId: 'Das', created: '19/06/2024', updated: '19/06/2024', operation: '809829919' },
        { field: 'Maker', userName: 'Krishna', userId: 'CBC', admin: 'Ashy Handgun', adminId: 'Das', created: '19/06/2024', updated: '19/06/2024', operation: '809829919' },
    ];

    return (
        <div className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Audit Trail</h2>

            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                {/* Search Bars */}
                <div className="p-5 flex flex-wrap items-center justify-between gap-4 border-b border-gray-50">
                    <div className="flex gap-4 flex-1">
                        <div className="relative flex-1 max-w-xs">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input 
                                type="text" 
                                placeholder="Search by User Name" 
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded text-sm outline-none focus:border-[#8B0000]"
                            />
                        </div>
                        <div className="relative flex items-center border border-gray-200 rounded px-3 py-2 bg-white min-w-[250px]">
                            <input type="text" placeholder="Start date" className="text-sm outline-none w-24" />
                            <span className="mx-2 text-gray-300">→</span>
                            <input type="text" placeholder="End date" className="text-sm outline-none w-24" />
                            <Calendar size={16} className="ml-auto text-gray-400" />
                        </div>
                    </div>

                    <button className="bg-[#8B0000] text-white px-4 py-2 rounded flex items-center gap-2 text-sm font-bold hover:bg-red-900 transition-colors">
                        <Download size={16} />
                        Download Sample File
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[#F8F9FA] border-b border-gray-100">
                            <tr>
                                <th className="p-4"><input type="checkbox" className="rounded" /></th>
                                {['Field Name', 'User Name', 'User ID', 'Admin Name', 'Admin ID', 'Created Date', 'Updated Date', 'Operation Performed'].map((h) => (
                                    <th key={h} className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 text-sm text-gray-600">
                            {data.map((row, idx) => (
                                <tr key={idx} className={`${idx === 2 ? 'bg-[#FFF5F5]' : ''} hover:bg-gray-50 transition-colors`}>
                                    <td className="p-4"><input type="checkbox" checked={idx === 2} readOnly className="rounded accent-[#8B0000]" /></td>
                                    <td className="p-4">{row.field}</td>
                                    <td className="p-4">{row.userName}</td>
                                    <td className="p-4">{row.userId}</td>
                                    <td className="p-4 flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs">SB</div>
                                        {row.admin}
                                    </td>
                                    <td className="p-4">{row.adminId}</td>
                                    <td className="p-4">{row.created}</td>
                                    <td className="p-4">{row.updated}</td>
                                    <td className="p-4">{row.operation}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-4 flex items-center justify-between bg-white border-t border-gray-50">
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>Row per page</span>
                        <select className="border rounded p-1 font-bold"><option>3</option></select>
                        <span>Go to <input type="text" defaultValue="9" className="w-8 border rounded p-1 text-center font-bold" /></span>
                    </div>
                    <div className="flex items-center gap-1">
                        <button className="p-1 border rounded text-gray-300"><ChevronLeft size={16} /></button>
                        {[1, '...', 4, 5, 6, 7, 8, '...', 50].map((p, i) => (
                            <button key={i} className={`px-3 py-1 text-xs border rounded ${p === 6 ? 'bg-[#FFF5F5] text-[#8B0000] border-[#8B0000] font-bold' : ''}`}>
                                {p}
                            </button>
                        ))}
                        <button className="p-1 border rounded"><ChevronRight size={16} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuditTrail;