import { useEffect, useState } from "react";

export default function detailPopUp({ isOpen, onClose, title, message, msgdetail, onDetail, onEdit, onDelete }) {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black opacity-30 z-40"></div>
      <div className="fixed inset-0 flex justify-center items-center z-50 p-4">
        <div className={`bg-gray-300 rounded-lg max-w-xl w-full p-6 shadow-md text-center border-1 border-black`}>
          <h2 className={`text-xl font-bold text-black mb-4`}>{title}</h2>
          <p className="mb-4 text-black">{message}</p>

          <div className="flex justify-center gap-4">
            <button
                onClick={onDetail}
                className={`bg-gray-400 text-black px-6 py-2 rounded border-2 hover:border-white transition`}
              >
                {msgdetail}
              </button>
              <button
                onClick={onEdit}
                className={`bg-gray-400 text-black px-6 py-2 rounded border-2 hover:border-white transition`}
              >
                Ubah Data
              </button>
              <button
                onClick={onDelete}
                className={`bg-gray-400 text-black px-6 py-2 rounded border-2 hover:border-white transition`}
              >
                Hapus
              </button>
              <button
                onClick={onClose}
                className={`bg-gray-400 text-black px-6 py-2 rounded border-2 hover:border-white transition`}
              >
                Kembali
              </button>
          </div>
        </div>
      </div>
    </>
  );
}