import React from 'react';
import { XCircle, X } from 'lucide-react';

const LoginFailedModal = ({ isOpen, onClose, attemptsLeft }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-2xl w-[400px] p-6 relative animate-in fade-in zoom-in duration-200">
                <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">
                    <X size={20} />
                </button>
                
                <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
                        <XCircle size={48} className="text-red-500" />
                    </div>
                    
                    <h2 className="text-red-500 text-2xl font-bold uppercase tracking-wide mb-4">Failed</h2>
                    
                    <p className="text-gray-800 text-lg mb-6">
                        Invalid Username or Password. You have {attemptsLeft} attempt(s) remaining
                    </p>
                    
                    <button
                        onClick={onClose}
                        className="bg-[#8B0000] hover:bg-red-900 text-white font-bold py-2 px-10 rounded-md transition-all shadow-md"
                    >
                        Okay
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginFailedModal;