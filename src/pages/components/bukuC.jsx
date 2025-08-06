import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PopUp from './popUp';
import DetailPopUp from './detailPopUp';
import DeletePopUp from './deletePopUp';
import { useRouter } from 'next/router';

const BukuC = () => {
  const router = useRouter();
  const [buku, setBuku] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortKey, setSortKey] = useState('buku_number');
  const [sortOrder, setSortOrder] = useState('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [Popup, setPopup] = useState({
    isOpen: false,
    status: "",
    title: "",
    message: "",
  });
  const [selectedItem, setSelectedItem] = useState(null);
  const [DetailPopup, setDetailPopup] = useState({
    isOpen: false,
    title: "",
    message: "",
    msgdetail: "",
  });
  const [DeletePopup, setDeletePopup] = useState({
    isOpen: false,
    message: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      setPopup({
      isOpen: true,
      status: "loading",
      title: "Memuat Data..",
      message: "Tunggu sebentar",
    });
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/buku`);
        setBuku(res.data.bukuCs || []);
        setIsLoading(false);
        setPopup(prev => ({ ...prev, isOpen: false }));
      } catch (error) {
        const msg = error?.response?.data?.message || "Error.";
      setPopup({
        isOpen: true,
        status: "error",
        title: "Error Memuat Data",
        message: msg,
      });
      }
    };

    fetchData();
  }, []);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const filteredBuku = searchQuery.trim() === ""
  ? buku
  : buku.filter((item) => {
      const query = searchQuery.toLowerCase();
      return (
        item.buku_pemilik?.toLowerCase() === query ||
        item.buku_address?.toLowerCase() === query ||
        item.buku_number?.toString() === query // exact match hanya untuk nomor
      );
    });


  const sortedBuku = [...filteredBuku].sort((a, b) => {
  const valA = a[sortKey];
  const valB = b[sortKey];

  // Paksa Nomor Buku C jadi numerik
  if (sortKey === 'buku_number') {
    return sortOrder === 'asc' ? valA - valB : valB - valA;
  }

  // Alamat & Pemilik → string
  const strA = (valA || '').toString().toLowerCase();
  const strB = (valB || '').toString().toLowerCase();
  return sortOrder === 'asc' ? strA.localeCompare(strB) : strB.localeCompare(strA);
});

const sortIcon = (key) => sortKey === key ? (sortOrder === 'asc' ? '↑' : '↓') : '↑↓';

  const handleEdit = async (item) => {
    router.push(`/editBukuC?id=${item._id}`)
  };

  const handleDetail = async (item) => {
    router.push(`/detailBukuC?id=${item._id}`)
  };

  const handleDelete = async (item) => {
    setDeletePopup({
      isOpen: true,
      message: `Apakah anda yakin untuk menghapus Buku C nomor ${item.buku_number}, atas nama ${item.buku_pemilik}?`
    });
  };
  
  const handleDeleting = async (item) => {
    setPopup({
      isOpen: true,
      status: "loading",
      title: "Menghapus Data..",
      message: "Tunggu sebentar",
    });
    try {
      setDeletePopup({ isOpen: false, message: "" });
      setDetailPopup({ isOpen: false, title: "", message: "", msgdetail: "" });
      const res = await axios.delete(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/buku?bukuCId=${item._id}`);
      await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data/status?bukuCId=${item._id}`);
      setPopup({
        isOpen: true,
        status: "success",
        title: "Berhasil Menghapus Data",
        message: "",
      });
      setTimeout(() => {
      router.reload();
    }, 1500);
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

  const onAdd = async () => {
    router.push(`/addBukuC`)
  };

  const handleRowClick = (item) => {
  setSelectedItem(item);
  setDetailPopup({
        isOpen: true,
        title: "Data Buku C",
        message: `Buku C nomor ${item.buku_number}, atas nama ${item.buku_pemilik}`,
        msgdetail: 'Lihat Data Tanah',
      });
};

  return (
    <div className='bg-gray-300 min-h-screen p-5 text-black shadow-xl/40 border'>
      <div className='mb-5'>
        <p className='text-l font-bold'>》
          <a href='/'className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Homepage</a> 》Buku C
        </p>
      </div>

      <div className='mb-5 max-w-md'>
        <input
          type='text'
          placeholder='Cari data buku c'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className='w-full p-2 rounded border border-gray-400 shadow-sm'
        />
        <button
                onClick={onAdd}
                className={`mt-2 bg-gray-400 text-black px-6 py-2 rounded border hover:border-white transition`}
              >
                (+) Tambah Buku C
              </button>
      </div>

      {isLoading ? (
        <p className='text-center'>Memuat data...</p>
      ) : (
        <div className='overflow-x-auto'>
          <table className='w-full bg-white text-left rounded-lg shadow'>
            <thead className='bg-gray-200'>
              <tr>
                <th className='p-3'>No</th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('buku_pemilik')}>
                  Nama Pemilik Tanah {sortIcon('buku_pemilik')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('buku_number')}>
                  Nomor Buku C {sortIcon('buku_number')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('buku_address')}>
                  Alamat {sortIcon('buku_address')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('buku_ket')}>
                  Status {sortIcon('buku_ket')}
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedBuku.length > 0 ? (
                sortedBuku.map((item, index) => (
                  <tr className='hover:bg-gray-100 cursor-pointer'
  onClick={() => handleRowClick(item)}>
                    <td className='p-3'>{index + 1}</td>
                    <td className='p-3'>{item.buku_pemilik}</td>
                    <td className='p-3'>{item.buku_number}</td>
                    <td className='p-3'>{item.buku_address}</td>
                    <td className='p-3'>{item.buku_ket}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="p-3 text-center text-gray-500">Data tidak ditemukan.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      <PopUp
        isOpen={Popup.isOpen}
        status={Popup.status}
        title={Popup.title}
        message={Popup.message}
        onClose={() => setPopup({ ...Popup, isOpen: false })}
      />
      <DetailPopUp
        isOpen={DetailPopup.isOpen}
        title={DetailPopup.title}
        message={DetailPopup.message}
        msgdetail={DetailPopup.msgdetail}
        onDetail={() => handleDetail(selectedItem)}
        onEdit={() => handleEdit(selectedItem)}
        onDelete={() => handleDelete(selectedItem)}
        onClose={() => setDetailPopup({ ...DetailPopup, isOpen: false })}
      />
      <DeletePopUp 
        isOpen={DeletePopup.isOpen}
        message={DeletePopup.message}
        onDelete={() => handleDeleting(selectedItem)}
        onClose={() => setPopup({ ...DeletePopup, isOpen: false })}
      />
    </div>
  );
};

export default BukuC;
