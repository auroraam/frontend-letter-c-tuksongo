import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import PopUp from './popUp';

const EditBukuC = () => {
    const router = useRouter();
  const { id } = router.query;
  const [formData, setFormData] = useState({
    buku_pemilik: '',
    buku_number: '',
    buku_address: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [Popup, setPopup] = useState({
        isOpen: false,
        status: "",
        title: "",
        message: "",
      });

  // Fetching (kalau mau nanti dipakai)
  useEffect(() => {
    if (!id) return;
    setPopup({
      isOpen: true,
      status: "loading",
      title: "Memuat Data..",
      message: "Tunggu sebentar",
    });
    const fetchData = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/buku/id?bukuCId=${id}`);
        setFormData(res.data.bukuC);
        setPopup(prev => ({ ...prev, isOpen: false }));
      } catch (error) {
        const msg = error?.response?.data?.message || "Error.";
      setPopup({
        isOpen: true,
        status: "error",
        title: "Error",
        message: msg,
      });
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');
    setPopup({
      isOpen: true,
      status: "loading",
      title: "Memperbarui Data..",
      message: "Tunggu sebentar",
    });

    try {
      await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/buku?bukuCId=${id}`, formData);
      setMessage('Data berhasil diperbarui!');
      setFormData({
        buku_pemilik: '',
        buku_number: '',
        buku_address: ''
      });
      setPopup({
        isOpen: true,
        status: "success",
        title: "Berhasil Memperbarui Data",
        message: "",
      });
    } catch (err) {
      const msg = err?.response?.data?.message || "Error.";
      setPopup({
        isOpen: true,
        status: "error",
        title: "Error",
        message: msg,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='bg-gray-300 min-h-screen p-5 text-black shadow-xl/40 border'>
      <div className='mb-5'>
        <p className='text-l font-bold'>
    》<a href='/' className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Homepage</a>
    {' 》'}
    <a href='/viewBukuC' className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Buku C</a>
    {' 》Edit Buku C'}
  </p>
      </div>

      <form onSubmit={handleSubmit} className='max-w-lg'>
        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>Nama Pemilik Tanah</label>
          <input
            type='text'
            name='buku_pemilik'
            value={formData.buku_pemilik}
            onChange={handleChange}
            className='w-full p-2 border rounded'
            required
          />
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>Nomor Buku C</label>
          <input
            type='number'
            name='buku_number'
            value={formData.buku_number}
            onChange={handleChange}
            className='w-full p-2 border rounded'
            required
          />
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>Alamat / Dusun</label>
          <input
            type='text'
            name='buku_address'
            value={formData.buku_address}
            onChange={handleChange}
            className='w-full p-2 border rounded'
            required
          />
        </div>

        <button
          type='submit'
          disabled={isSubmitting}
          className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'
        >
          {isSubmitting ? 'Menyimpan...' : 'Simpan'}
        </button>

        {message && <p className='mt-4 text-green-700 font-medium'>{message}</p>}
      </form>
      <PopUp
                    isOpen={Popup.isOpen}
                    status={Popup.status}
                    title={Popup.title}
                    message={Popup.message}
                    onClose={() => setPopup({ ...Popup, isOpen: false })}
                  />
    </div>
  );
};

export default EditBukuC;
