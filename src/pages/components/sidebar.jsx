// SidebarStatic.js
import React from 'react';
import { FaBook, FaList, FaExchangeAlt } from 'react-icons/fa';

const SidebarStatic = () => {
  return (
    <div>
      {/* Sidebar tetap terbuka */}
      <div className="w-64 bg-gray-300 h-full fixed shadow-xl/40 border border-black">
        <div className='text-black'>
            <p className='m-5 mt-8 mb-8 justify-items-center text-center font-semibold text-xl'>Website Letter C Tuksongo</p>
            <div className="flex flex-col justify-items-center text-left text-black font-bold text-l">
                <a href="/viewBukuC" className="mx-3 flex items-center p-4 hover:bg-white gap-3"><FaBook />Buku C</a>
                <a href="/viewData" className="mx-3 flex items-center p-4 hover:bg-white gap-3"><FaList />Data Tanah</a>
                <a href="/viewPerpindahan" className="mx-3 flex items-center p-4 hover:bg-white gap-3"><FaExchangeAlt />Perpindahan</a>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarStatic;
