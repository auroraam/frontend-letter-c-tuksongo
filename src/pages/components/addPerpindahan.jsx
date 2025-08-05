import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import PopUp from './popUp';

const AddPerpindahan = () => {
  const router = useRouter();
  const { id } = router.query; // id = data id
  const [formData, setFormData] = useState({
    data_id: '',
    buku_id: '',
    no_persil: '',
    perpindahan_asal: '',
    perpindahan_tujuan: '',
    perpindahan_luas_ha: '',
    perpindahan_luas_m2: '',
    perpindahan_tahun: '',
    perpindahan_alasan: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedData, setSelectedData] = useState(null);
  const [selectedBuku, setSelectedBuku] = useState(null);
  const [Popup, setPopup] = useState({
        isOpen: false,
        status: "",
        title: "",
        message: "",
      });
  const [allBukuC, setAllBukuC] = useState([]);
  const [pindahSemua, setPindahSemua] = useState(false);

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
      await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/perpindahan`, formData);
      await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data/status?bukuCId=${selectedData.buku_id}`);
      const tujuanId = allBukuC.find(b => b.buku_number == formData.perpindahan_tujuan)?._id;
      if (tujuanId) {
        await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data/status?bukuCId=${tujuanId}`);
      }
      setMessage('Perpindahan berhasil ditambahkan!');
      setFormData({
        data_id: selectedData._id,
        buku_id: selectedData.buku_id,
        no_persil: selectedData.data_no_persil,
        perpindahan_asal: selectedBuku.buku_number,
        perpindahan_tujuan: '',
        perpindahan_luas_ha: '',
        perpindahan_luas_m2: '',
        perpindahan_tahun: '',
        perpindahan_alasan: ''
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
  if (!id) return;
  setPopup({
      isOpen: true,
      status: "loading",
      title: "Memuat Data..",
      message: "Tunggu sebentar",
    });

  const fetchAll = async () => {
    try {
      const { data: dataRes } = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data/id?dataId=${id}`);
      const data = dataRes.data;
      setSelectedData(data);

      const { data: bukuRes } = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/buku/id?bukuCId=${data.buku_id}`);
      const buku = bukuRes.bukuC;
      setSelectedBuku(buku);

      const { data: allBukuRes } = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/buku`);
        const filtered = allBukuRes.bukuCs
          .filter(b => b.buku_number !== buku.buku_number)
          .sort((a, b) => a.buku_number - b.buku_number);
        setAllBukuC(filtered);

      setFormData({
        data_id: id,
        buku_id: data.buku_id,
        no_persil: data.data_no_persil,
        perpindahan_asal: buku.buku_number,
        perpindahan_tujuan: '',
        perpindahan_luas_ha: '',
        perpindahan_luas_m2: '',
        perpindahan_tahun: '',
        perpindahan_alasan: ''
      });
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

  fetchAll();
}, [id]);

  useEffect(() => {
    if (pindahSemua && selectedData) {
      setFormData(prev => ({
        ...prev,
        perpindahan_luas_ha: selectedData.data_luas_ha,
        perpindahan_luas_m2: selectedData.data_luas_m2
      }));
    }
  }, [pindahSemua, selectedData]);

  return (
    <div className='bg-gray-300 min-h-screen p-5 text-black shadow-xl/40 border'>
      <div className='mb-5'>
        {selectedData && selectedBuku && (
  <p className='text-l font-bold'>
    》<a href='/' className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Homepage</a>
    {' 》'}
    <a href='/viewBukuC' className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Buku C</a>
    {' 》'}
    <a href={`/detailBukuC?id=${selectedData.buku_id}`} className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Data Tanah</a>
    {' 》'}
    <a href={`/detailData?id=${id}`} className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Perpindahan Tanah</a>
    {' 》Tambah Perpindahan Tanah'}
  </p>
)}
      </div>

      <form onSubmit={handleSubmit} className='max-w-2xl'>

        <div className='mb-4'>
          <label className='flex items-center gap-2 font-semibold'>
            <input
              type='checkbox'
              checked={pindahSemua}
              onChange={() => setPindahSemua(!pindahSemua)}
            />
            Pindahkan Semua Tanah
          </label>
        </div>

        {/* Field lain */}
        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>Buku C Tujuan</label>
          <select
            name='perpindahan_tujuan'
            value={formData.perpindahan_tujuan}
            onChange={handleChange}
            className='w-full p-2 border rounded'
            required
          >
            <option value=''>Pilih Buku C</option>
            {allBukuC.map((b) => (
              <option key={b._id} value={b.buku_number}>
                {b.buku_number}
              </option>
            ))}
          </select>
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>Luas (Ha)</label>
          <input
            type='number'
            name='perpindahan_luas_ha'
            value={formData.perpindahan_luas_ha}
            onChange={handleChange}
            className='w-full p-2 border rounded'
            required
          />
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>Luas (m²)</label>
          <input
            type='number'
            name='perpindahan_luas_m2'
            value={formData.perpindahan_luas_m2}
            onChange={handleChange}
            className='w-full p-2 border rounded'
            required
          />
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>Tanggal/Tahun Perpindahan</label>
          <input
            type='text'
            name='perpindahan_tahun'
            value={formData.perpindahan_tahun}
            onChange={handleChange}
            className='w-full p-2 border rounded'
            maxLength={20}
            required
          />
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-semibold'>Alasan Perpindahan</label>
          <textarea
            name='perpindahan_alasan'
            value={formData.perpindahan_alasan}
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
          {isSubmitting ? 'Menyimpan...' : 'Simpan Perpindahan'}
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

export default AddPerpindahan;
