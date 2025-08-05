import React from 'react';

const Header = ({ title = 'Halaman Utama' }) => {
  return (
    <div>
      {/* Sidebar tetap terbuka */}
      <div className="bg-gray-300 h-16 fixed w-full shadow-xl/40 border border-black">
        <div className='m-5 text-black text-left font-semibold text-xl'>
            <p>{title}</p>
        </div>
      </div>
    </div>
  );
};

export default Header;
