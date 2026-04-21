import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const CustomSelect = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("User Type");
  const dropdownRef = useRef(null);

  const options = ["CBC", "CBC Maker", "MDS", "DS", "Agent"];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block w-40" ref={dropdownRef}>
      {/* The visible "Select" box */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="border border-gray-200 rounded px-3 py-1.5 text-sm text-gray-600 flex items-center justify-between cursor-pointer bg-white hover:border-[#8B0000] transition-colors"
      >
        <span>{selected}</span>
        <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {/* The actual Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-100 rounded shadow-lg overflow-hidden outline-none">
          {options.map((option) => (
            <div
              key={option}
              onClick={() => {
                setSelected(option);
                setIsOpen(false);
              }}
              className="px-3 py-2 text-sm text-gray-600 cursor-pointer hover:bg-[#FEE2E9] hover:text-black transition-colors outline-none"
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomSelect;