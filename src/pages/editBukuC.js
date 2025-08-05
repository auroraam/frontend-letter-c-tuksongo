// pages/index.js

import React from 'react';
import Sidebar from './components/sidebar';
import Header from './components/header';
import EditBukuC from './components/editBukuC';
import { useEffect } from 'react';
import { useRouter } from 'next/router';

const EditBuku = () => {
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
        <Header title='Edit Buku C'/>
        <div className='mt-22 h-full'>
          <EditBukuC />
        </div>
      </div>
    </div>
  );
};

export default EditBuku;