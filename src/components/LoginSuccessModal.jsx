import React from 'react';

const LoginSuccessModal = ({ isOpen, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-s">
      <div className="bg-white rounded-m shadow-2xl p-4 w-[350px] flex flex-col items-center">
        
        <h2 className="text-1xl font-semibold text-gray-700 mb-4 text-center">
          Congratulations!!! Login Successfull
        </h2>

        <div className="flex gap-12 w-full justify-center">
          {/* OK Button */}
          <button 
          type="button"
            onClick={onConfirm}
            className="bg-[#8B0000] text-white font-bold py-2 px-7 rounded-xl hover:bg-red-900 transition-colors text-lg"
          >
            OK
          </button>

          {/* NO Button */}
          <button 
            onClick={onCancel}
            className="border-2 border-[#8B0000] text-[#8B0000] font-bold py-2 px-7 rounded-xl hover:bg-red-50 transition-colors text-m"
          >
            NO
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginSuccessModal;