import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import PopUp from './popUp';
import DetailPopUp from './detailPopUp';
import DeletePopUp from './deletePopUp';

const Data = () => {
  const router = useRouter();
  const [expandedRows, setExpandedRows] = useState([]);
  const [perpindahan, setPerpindahan] = useState([]);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortKey, setSortKey] = useState('data_no_persil');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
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
  const toggleRow = (id) => {
      setExpandedRows((prev) =>
        prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
      );
    };

  useEffect(() => {
    const fetchData = async () => {
      setPopup({
      isOpen: true,
      status: "loading",
      title: "Memuat Data..",
      message: "Tunggu sebentar",
    });
      try {
        const [res, perpindahanRes] = await Promise.all([
          axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data`),
          axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/perpindahan`)
        ]);
        setData(res.data.datas || []);
        setPerpindahan(perpindahanRes.data.perpindahans || []);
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

  const filteredData = searchQuery.trim() === ""
  ? data
  : data.filter((item) => {
      const query = searchQuery.toLowerCase();
      return (
        item.buku_number?.toString() === query ||
        item.data_no_persil?.toLowerCase() === query ||
        item.data_kelas_desa?.toLowerCase() === query ||
        item.data_klasifikasi_tanah?.toString() === query ||
        item.data_luas_ha?.toString() === query ||
        item.data_luas_m2?.toString() === query ||
        item.data_ipd_rp?.toLowerCase() === query ||
        item.data_ipd_s?.toLowerCase() === query ||
        item.data_ket?.toLowerCase() === query
      );
    });

  const sortedData = [...filteredData].sort((a, b) => {
  const valA = a[sortKey];
  const valB = b[sortKey];

  // Paksa Nomor Buku C jadi numerik
  if (sortKey === 'data_no_persil') {
    return sortOrder === 'asc' ? valA - valB : valB - valA;
  }

  // Alamat & Pemilik → string
  const strA = (valA || '').toString().toLowerCase();
  const strB = (valB || '').toString().toLowerCase();
  return sortOrder === 'asc' ? strA.localeCompare(strB) : strB.localeCompare(strA);
});

const sortIcon = (key) => sortKey === key ? (sortOrder === 'asc' ? '↑' : '↓') : '↑↓';

  const handleEdit = async (item) => {
    router.push(`/editData?id=${item._id}`)
  };

  const handleDetail = async (item) => {
    router.push(`/detailData?id=${item._id}`)
  };

  const handleDelete = async (item) => {
    setSelectedItem(item);
    setDeletePopup({
      isOpen: true,
      message: `Apakah anda yakin untuk menghapus Data (${item.data_klasifikasi_tanah}) dengan Nomor Persil ${item.data_no_persil}?`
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
      const res = await axios.delete(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data?dataId=${item._id}`);
      await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data/status?bukuCId=${item.buku_id}`);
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

  const handleRowClick = (item) => {
  setSelectedItem(item);
  setDetailPopup({
        isOpen: true,
        title: "Data Tanah",
        message: `Tanah (${item.data_klasifikasi_tanah}) dengan nomor persil ${item.data_no_persil}`,
        msgdetail: 'Lihat Perpindahan Tanah',
      });
};

  return (
    <div className='bg-gray-300 min-h-screen p-5 text-black shadow-xl/40 border'>
      <div className='mb-5'>
        <p className='text-l font-bold'>》<a href='/'className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Homepage</a> 》Data Tanah
        </p>
      </div>

      <div className='mb-5 max-w-md'>
        <input
          type='text'
          placeholder='Cari data tanah'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className='w-full p-2 rounded border border-gray-400 shadow-sm'
        />
      </div>

      {isLoading ? (
        <p className='text-center'>Memuat data...</p>
      ) : (
        <div className='overflow-x-auto'>
          <table className='w-full bg-white text-left rounded-lg shadow'>
            <thead className='bg-gray-200'>
              <tr>
                <th className='p-3'>No</th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('buku_number')}>
                  Nomor Buku C {sortIcon('buku_number')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('data_klasifikasi_tanah')}>
                  Jenis Tanah {sortIcon('data_klasifikasi_tanah')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('data_no_persil')}>
                  Nomor Persil {sortIcon('data_no_persil')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('data_kelas_desa')}>
                  Kelas Desa {sortIcon('data_kelas_desa')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('data_luas_ha')}>
                  Luas (ha) {sortIcon('data_luas_ha')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('data_luas_m2')}>
                  Luas (m2) {sortIcon('data_luas_m2')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('data_ipd_rp')}>
                  Besar IPD (Rp) {sortIcon('data_ipd_rp')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('data_ipd_s')}>
                  Besar IPD (s) {sortIcon('data_ipd_s')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('data_ket')}>
                  Keterangan {sortIcon('data_ket')}
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedData.map((item, index) => (
                <React.Fragment key={item._id}>
                <tr key={item._id} className='hover:bg-gray-100 cursor-pointer' onClick={() => handleRowClick(item)}>
                  <td className='p-3 flex items-center gap-2'>
                    <button
                      className="font-bold text-lg cursor-pointer items-center"
                      onClick={(e) => {
                        e.stopPropagation(); // ⛔ mencegah trigger handleRowClick
                        toggleRow(item._id);
                      }}
                    >
                      {expandedRows.includes(item._id) ? "➖" : "➕"}
                    </button>
                    {index + 1}
                  </td>
                  <td className='p-3'>{item.buku_number}</td>
                  <td className='p-3'>{item.data_klasifikasi_tanah}</td>
                  <td className='p-3'>{item.data_no_persil}</td>
                  <td className='p-3'>{item.data_kelas_desa}</td>
                  <td className='p-3'>{item.data_luas_ha}</td>
                  <td className='p-3'>{item.data_luas_m2}</td>
                  <td className='p-3'>{item.data_ipd_rp}</td>
                  <td className='p-3'>{item.data_ipd_s}</td>
                  <td className='p-3'>{item.data_ket}</td>
                </tr>
                {expandedRows.includes(item._id) && (
                  <tr>
                    <td colSpan={9} className="bg-gray-50 p-4">
                      <strong>Riwayat Perpindahan:</strong>
                      <ul className="list-disc list-inside mt-2">
                        {perpindahan
                          .filter((p) => p.data_id === item._id) // ⬅️ Filter berdasarkan data_id
                          .map((p) => (
                            <li key={p._id}>
                              {p.perpindahan_tahun} → {p.perpindahan_alasan} ke no {p.perpindahan_tujuan}, luas: {p.perpindahan_luas_ha} ha / {p.perpindahan_luas_m2} m² 
                            </li>
                          ))}
                      </ul>
                        
                      {/* Jika tidak ada perpindahan */}
                      {perpindahan.filter((p) => p.data_id === item._id).length === 0 && (
                        <div className="italic text-gray-500">Tidak ada riwayat perpindahan.</div>
                      )}
                    </td>
                  </tr>
                )}
                </React.Fragment>
              ))}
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
                    onClose={() => setDeletePopup({ ...DeletePopup, isOpen: false })}
                  />
    </div>
  );
};

export default Data;
