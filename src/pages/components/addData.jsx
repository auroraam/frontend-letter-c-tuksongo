import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import PopUp from './popUp';

const AddData = () => {
  const router = useRouter();
        const { id } = router.query; // id = buku c
  const [formData, setFormData] = useState({
    buku_id: '',
    data_no_persil: '',
    data_kelas_desa: '',
    data_klasifikasi_tanah: '',
    data_luas_ha: '',
    data_luas_m2: '',
    data_ipd_rp: '',
    data_ipd_s: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [Popup, setPopup] = useState({
        isOpen: false,
        status: "",
        title: "",
        message: "",
      });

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
      title: "Menambah Data..",
      message: "Tunggu sebentar",
    });

    try {
      await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data`, formData);
      await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data/status?bukuCId=${id}`);
      setFormData({
        buku_id: id,
        data_no_persil: '',
        data_kelas_desa: '',
        data_klasifikasi_tanah: '',
        data_luas_ha: '',
        data_luas_m2: '',
        data_ipd_rp: '',
        data_ipd_s: '',
      });
      setPopup({
        isOpen: true,
        status: "success",
        title: "Berhasil Menambah Data",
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

  useEffect(() => {
    if (id) {
      setFormData(prev => ({ ...prev, buku_id: id }));
    }
  }, [id]);

  return (
    <div className='bg-gray-300 min-h-screen p-5 text-black shadow-xl/40 border'>
      <div className='mb-5'>
        <p className='text-l font-bold'>
    》<a href='/' className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Homepage</a>
    {' 》'}
    <a href='/viewBukuC' className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Buku C</a>
    {' 》'}
    <a href={`/detailBukuC?id=${id}`} className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Data Tanah</a>
    {' 》Tambah Data Tanah'}
  </p>
      </div>

      <form onSubmit={handleSubmit} className='max-w-2xl'>

  {[
    { label: 'No Persil', name: 'data_no_persil' },
    { label: 'Kelas Desa', name: 'data_kelas_desa' },
    { label: 'Luas (Ha)', name: 'data_luas_ha', type: 'number' },
    { label: 'Luas (m²)', name: 'data_luas_m2', type: 'number' },
    { label: 'IPD (Rp)', name: 'data_ipd_rp' },
    { label: 'IPD (S)', name: 'data_ipd_s' },
  ].map((field, i) => (
    <div key={i} className='mb-4'>
      <label className='block mb-1 font-semibold'>{field.label}</label>
      <input
        type={field.type || 'text'}
        name={field.name}
        value={formData[field.name]}
        onChange={handleChange}
        className='w-full p-2 border rounded'
      />
    </div>
  ))}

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

  <button
    type='submit'
    disabled={isSubmitting}
    className='bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700'
  >
    {isSubmitting ? 'Menyimpan...' : 'Simpan Data'}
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

export default AddData;
