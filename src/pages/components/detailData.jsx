import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import PopUp from './popUp';
import DetailPopUp2 from './detailPopUp2';
import DeletePopUp from './deletePopUp';

const DetailData = () => {
    const router = useRouter();
          const { id } = router.query; // id = data
  const [perpindahan, setPerpindahan] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortKey, setSortKey] = useState('perpindahan_tujuan');
  const [sortOrder, setSortOrder] = useState('asc');
  const [selectedData, setSelectedData] = useState(null);
  const [Popup, setPopup] = useState({
        isOpen: false,
        status: "",
        title: "",
        message: "",
      });
      const [selectedItem, setSelectedItem] = useState(null);
      const [DetailPopup2, setDetailPopup2] = useState({
          isOpen: false,
          title: "",
          message: "",
        });
        const [DeletePopup, setDeletePopup] = useState({
          isOpen: false,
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
    const fetchPerpindahan = async () => {
      try {
        const [perpindahanRes, dataRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/perpindahan/data?dataId=${id}`),
        axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data/id?dataId=${id}`)
      ]);
        setPerpindahan(perpindahanRes.data.perpindahan || []);
        setSelectedData(dataRes.data.data || null);
        setIsLoading(false);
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

    fetchPerpindahan();
  }, [id]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const sortedPerpindahan = [...perpindahan].sort((a, b) => {
  const valA = a[sortKey];
  const valB = b[sortKey];

  // Paksa Nomor Buku C jadi numerik
  if (sortKey === 'perpindahan_asal') {
    return sortOrder === 'asc' ? valA - valB : valB - valA;
  }

  // Alamat & Pemilik → string
  const strA = (valA || '').toString().toLowerCase();
  const strB = (valB || '').toString().toLowerCase();
  return sortOrder === 'asc' ? strA.localeCompare(strB) : strB.localeCompare(strA);
});

const sortIcon = (key) => sortKey === key ? (sortOrder === 'asc' ? '↑' : '↓') : '↑↓';

const onAdd = async () => {
    router.push(`/addPerpindahan?id=${id}`)
  };

  const handleDelete = async (item) => {
    setSelectedItem(item);
    setDeletePopup({
      isOpen: true,
      message: `Apakah anda yakin untuk menghapus Perpindahan Tanah dari Buku C Nomor ${item.perpindahan_asal} ke ${item.perpindahan_tujuan}?`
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
    setDetailPopup2({ isOpen: false, title: "", message: "" });
      const res = await axios.delete(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/perpindahan?perpindahanId=${item._id}`);
      await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data/status?bukuCId=${item.buku_id}`);
      const tujuanRes = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/buku/number?bukuCNumber=${item.perpindahan_tujuan}`);
      const tujuanId = tujuanRes.data.bukuC?._id;
      if (tujuanId) {
        await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data/status?bukuCId=${tujuanId}`);
      }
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
  setDetailPopup2({
        isOpen: true,
        title: "Data Perpindahan Tanah",
        message: `Perpindahan tanah untuk Data Tanah dengan nomor persil ${selectedData.data_no_persil}`,
      });
};

  return (
    <div className='bg-gray-300 min-h-screen p-5 text-black shadow-xl/40 border'>
      <div className='mb-5'>
        <p className='text-l font-bold'>
    》<a href='/' className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Homepage</a>
    {' 》'}
    <a href='/viewBukuC' className='hover:underline hover:text-black text-gray-600 cursor-pointer'>Buku C</a>
    {' 》'}
    {selectedData && (
  <a href={`/detailBukuC?id=${selectedData.buku_id}`} className='hover:underline hover:text-black text-gray-600 cursor-pointer'>
    Data Tanah
  </a>
)}
    {' 》 Perpindahan Tanah'}
  </p>
      </div>

      <div className='mb-5 max-w-md'>
        {selectedData ? (
  <div>
    <p className="font-semibold mb-1">Identitas Data Tanah</p>
    <p><span className="font-medium">No Persil:</span> {selectedData.data_no_persil}</p>
    <p><span className="font-medium">Jenis Tanah:</span> {selectedData.data_klasifikasi_tanah}</p>
    <p><span className="font-medium">Luas (ha, m2):</span> {selectedData.data_luas_ha}, {selectedData.data_luas_m2}</p>
  </div>
) : (
  <p className="text-gray-500 italic">Memuat detail Data...</p>
)}
        <button
                onClick={onAdd}
                className={`mt-2 bg-gray-400 text-black px-6 py-2 rounded border hover:border-white transition`}
              >
                (+) Tambah Perpindahan Tanah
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
                <th className='p-3 cursor-pointer' onClick={() => handleSort('perpindahan_asal')}>
                  Buku C Asal {sortIcon('perpindahan_asal')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('perpindahan_tujuan')}>
                  Buku C Tujuan {sortIcon('perpindahan_tujuan')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('perpindahan_luas_ha')}>
                  Luas (ha) {sortIcon('perpindahan_luas_ha')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('perpindahan_luas_m2')}>
                  Luas (m2) {sortIcon('perpindahan_luas_m2')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('perpindahan_tahun')}>
                  Tanggal Perpindahan {sortIcon('perpindahan_tahun')}
                </th>
                <th className='p-3 cursor-pointer' onClick={() => handleSort('perpindahan_alasan')}>
                  Alasan {sortIcon('perpindahan_alasan')}
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedPerpindahan.map((item, index) => (
                <tr key={item._id} className='hover:bg-gray-100 cursor-pointer' onClick={() => handleRowClick(item)}>
                  <td className='p-3'>{index + 1}</td>
                  <td className='p-3'>{item.perpindahan_asal}</td>
                  <td className='p-3'>{item.perpindahan_tujuan}</td>
                  <td className='p-3'>{item.perpindahan_luas_ha}</td>
                  <td className='p-3'>{item.perpindahan_luas_m2}</td>
                  <td className='p-3'>{item.perpindahan_tahun}</td>
                  <td className='p-3'>{item.perpindahan_alasan}</td>
                </tr>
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
                  <DetailPopUp2
                    isOpen={DetailPopup2.isOpen}
                    title={DetailPopup2.title}
                    message={DetailPopup2.message}
                    onDelete={() => handleDelete(selectedItem)}
                    onClose={() => setDetailPopup2({ ...DetailPopup2, isOpen: false })}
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

export default DetailData;
