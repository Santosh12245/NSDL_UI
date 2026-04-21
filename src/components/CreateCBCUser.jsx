import React from 'react';
import { ChevronDown } from 'lucide-react';

const CreateCBCUser = () => {
    // Utility for input groups
    const InputField = ({ label, placeholder, type = "text", required = false }) => (
        <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-700">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <input
                type={type}
                placeholder={placeholder}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:ring-1 focus:ring-[#8B0000] transition-all"
            />
        </div>
    );
    const FileUploadField = ({ label, required }) => (
        <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-700">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className="relative border-2 border-dashed border-gray-300 rounded-md p-2 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept=".pdf" />
                <div className="flex items-center gap-2 text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                    <span className="text-[11px]">Upload {label} (.pdf Only)</span>
                </div>
            </div>
        </div>
    );

    return (
        <div className="p-6 bg-white min-h-full">
            <h2 className="text-lg font-bold text-gray-800 mb-6 border-b pb-2">Create CBC User</h2>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {/* Row 1 */}
                <InputField label="First Name" placeholder="Enter First Name" required />
                <InputField label="Middle Name" placeholder="Enter Middle Name" />

                {/* Row 2 */}
                <InputField label="Last Name" placeholder="Enter Last Name" required />
                <InputField label="CEO Name" placeholder="Enter CEO Name" required />

                {/* Row 3 */}
                <InputField label="Company Name" placeholder="Enter Company Name" required />
                <InputField label="Email ID" placeholder="Enter Email ID" required type="email" />

                {/* Row 4 */}
                <InputField label="PAN" placeholder="Enter PAN" required />
                <InputField label="Mobile Number" placeholder="Enter Mobile Number" required />

                {/* Row 5 */}
                <InputField label="FAX Number" placeholder="Enter FAX Number" />
                <InputField label="Admin Name" placeholder="Enter Admin Name" required />

                {/* Row 6 */}
                <InputField label="Admin Email" placeholder="Enter Admin Email" required type="email" />
                <InputField label="Admin Mobile Number" placeholder="Enter Admin Mobile Number" required />

                {/* Row 7 */}
                <InputField label="Business Address Line 1" placeholder="Enter Business Address Line" required />
                <InputField label="Country" placeholder="India" required />

                {/* Row 8 */}
                <InputField label="PIN Code" placeholder="Enter PIN Code" required />
                <InputField label="State" placeholder="Enter State" required />

                {/* Row 9 */}
                <InputField label="District" placeholder="Enter District" required />
                <InputField label="City" placeholder="Enter City" required />

                {/* Row 10 */}
                <InputField label="Account Number" placeholder="Enter Account Number" required />
                <InputField label="GST Number" placeholder="Enter GST Number" required />

                {/* Specialized Fields */}
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-gray-700">Institution Type <span className="text-red-500">*</span></label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none bg-white">
                        <option>Select Institution Type</option>
                    </select>
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-gray-700">Telephone Number <span className="text-red-500">*</span></label>
                    <div className="flex gap-2">
                        <input placeholder="STD Code" className="w-1/3 px-3 py-2 border border-gray-300 rounded-md text-sm" />
                        <input placeholder="Telephone Number" className="w-2/3 px-3 py-2 border border-gray-300 rounded-md text-sm" />
                    </div>
                </div>

                <InputField label="Affiliate Fee" placeholder="Enter Affiliate Fee" required />
                <InputField label="Number of Staff" placeholder="Enter Number of Staff" required type="number" />

                {/* Date Selectors */}
                <InputField label="Agreement From Date" placeholder="Choose Date" required type="date" />
                <InputField label="Agreement To Date" placeholder="Choose Date" required type="date" />

                <InputField label="Entity PAN Card" placeholder="Enter Entity PAN Card" required />
                <InputField label="Incorporation Address Line 1" placeholder="Enter Incorporation Address" required />

                {/* Full width field */}
                <div className="md:col-span-2 flex flex-col gap-1">
                    <label className="text-xs font-semibold text-gray-700">Product Features <span className="text-red-500">*</span></label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none bg-white">
                        <option>ACCOUNT_OPENING</option>
                    </select>
                </div>
                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mt-4">
                    <FileUploadField label="Bank Resolution" required />
                    <FileUploadField label="Authorized Signatory KYC" required />
                    <FileUploadField label="Certificate of Incorporation" required />
                    <FileUploadField label="First Page of Agreement" required />
                    <FileUploadField label="Last Page of Agreement" required />
                    <FileUploadField label="Business Proposal" required />
                </div>

                {/* --- Terms & Conditions --- */}
                <div className="md:col-span-2 flex gap-3 mt-6 items-start">
                    <input type="checkbox" className="mt-1 accent-[#8B0000]" required />
                    <p className="text-[11px] text-gray-600 leading-relaxed">
                        By using our services, you confirm that you are at least 18 years old and legally capable of entering into agreements.
                        You are responsible for securing your account details and for any activity under your account.
                        Fees may apply to certain services, which will be disclosed at the time of use.
                        Services are provided for personal, lawful purposes only. Your personal data will be handled in accordance with our Privacy Policy.
                        We may update these terms from time to time, and your continued use of the services constitutes acceptance of any changes.
                        We are not liable for any damages arising from the use of our services, except where required by law.
                        We reserve the right to suspend or terminate your access if you violate these terms.
                        These terms are governed by the laws of [Jurisdiction].
                    </p>
                </div>

                {/* --- Action Buttons --- */}
                <div className="md:col-span-2 flex justify-end gap-5 mt-8">
                    <button
                        type="submit"
                        className="px-4 py-2 bg-[#8B0000] text-white text-sm font-bold rounded shadow-sm hover:bg-red-900 transition-colors  tracking-wider"
                    >
                        Create
                    </button>
                    <button
                        type="reset"
                        className="px-4 py-2 border border-[#8B0000] text-[#8B0000] text-sm font-bold rounded shadow-sm hover:bg-red-50 transition-colors  tracking-wider"
                    >
                        Reset
                    </button>
                </div>

                {/* Form Action Buttons */}
                {/* <div className="md:col-span-2 flex justify-end gap-4 mt-6">
                    <button type="button" className="px-6 py-2 border border-gray-300 rounded-md text-sm font-semibold hover:bg-gray-50">Cancel</button>
                    <button type="submit" className="px-6 py-2 bg-[#8B0000] text-white rounded-md text-sm font-semibold hover:bg-red-900 transition-colors">
                        Create User
                    </button>
                </div> */}
            </form>
        </div>
    );
};

export default CreateCBCUser;