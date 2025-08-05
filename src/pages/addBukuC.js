// pages/index.js

import React from 'react';
import Sidebar from './components/sidebar';
import Header from './components/header';
import AddBukuC from './components/addBukuC';
import { useEffect } from 'react';
import { useRouter } from 'next/router';

const AddBuku = () => {
  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const expiry = parseInt(localStorage.getItem("loginExpiry"));

    if (!isLoggedIn || Date.now() > expiry) {
      router.push("/");
    }
  }, []);

  return (
    <div className='flex bg-white'>
      <Sidebar className='w-64 fixed'></Sidebar>
      <div className="flex flex-col flex-1 ml-70 w-full">
        <Header title='Tambah Buku C'/>
        <div className='mt-22 h-full'>
          <AddBukuC />
        </div>
      </div>
    </div>
  );
};

export default AddBuku;