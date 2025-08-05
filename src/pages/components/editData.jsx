import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import PopUp from './popUp';

const EditData = () => {
  const router = useRouter();
        const { id } = router.query;
  const [formData, setFormData] = useState({
    buku_id: '',
    data_no_persil: '',
    data_kelas_desa: '',
    data_klasifikasi_tanah: '',
    data_luas_ha: '',
    data_luas_m2: '',
    data_ipd_rp: '',
    data_ipd_s: '',
    data_ket: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [Popup, setPopup] = useState({
          isOpen: false,
          status: "",
          title: "",
          message: "",
        });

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
        const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data/id?dataId=${id}`);
        setFormData(res.data.data);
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
      await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data?dataId=${id}`, formData);
      await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data/status?bukuCId=${formData.buku_id}`);
      setFormData({
        buku_id: formData.buku_id,
        data_no_persil: '',
        data_kelas_desa: '',
        data_klasifikasi_tanah: '',
        data_luas_ha: '',
        data_luas_m2: '',
        data_ipd_rp: '',
        data_ipd_s: '',
        data_ket: '',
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
    {' 》'}
    {formData.buku_id && (
  <a
    href={`/detailBukuC?id=${formData.buku_id}`}
    className='hover:underline hover:text-black text-gray-600 cursor-pointer'
  >
    Data Tanah
  </a>
)}
    {' 》Edit Data Tanah'}
  </p>
      </div>

      <form onSubmit={handleSubmit} className='max-w-2xl'>
        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>No Persil</label>
          <input
            type='text'
            name='data_no_persil'
            value={formData.data_no_persil}
            onChange={handleChange}
            className='w-full p-2 border rounded'
            required
          />
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>Kelas Desa</label>
          <input
            type='text'
            name='data_kelas_desa'
            value={formData.data_kelas_desa}
            onChange={handleChange}
            className='w-full p-2 border rounded'
            required
          />
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>Klasifikasi Tanah</label>
          <select
            name='data_klasifikasi_tanah'
            value={formData.data_klasifikasi_tanah}
            onChange={handleChange}
            className='w-full p-2 border rounded'
            required
          >
            <option value=''>Pilih Klasifikasi</option>
            <option value='Sawah'>Sawah</option>
            <option value='Tanah Darat'>Tanah Darat</option>
          </select>
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>Luas (Ha)</label>
          <input
            type='number'
            name='data_luas_ha'
            value={formData.data_luas_ha}
            onChange={handleChange}
            className='w-full p-2 border rounded'
          />
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>Luas (m²)</label>
          <input
            type='number'
            name='data_luas_m2'
            value={formData.data_luas_m2}
            onChange={handleChange}
            className='w-full p-2 border rounded'
          />
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>IPD (Rp)</label>
          <input
            type='text'
            name='data_ipd_rp'
            value={formData.data_ipd_rp}
            onChange={handleChange}
            className='w-full p-2 border rounded'
          />
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>IPD (S)</label>
          <input
            type='text'
            name='data_ipd_s'
            value={formData.data_ipd_s}
            onChange={handleChange}
            className='w-full p-2 border rounded'
          />
        </div>

        <button
          type='submit'
          disabled={isSubmitting}
          className='bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700'
        >
          {isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
  {message && <p className='mt-4 font-medium text-green-700'>{message}</p>}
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

export default EditData;
