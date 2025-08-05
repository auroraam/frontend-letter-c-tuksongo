import React from 'react';
import {Card, CardHeader, CardBody, Divider, Link} from "@heroui/react";
import { useState, useEffect } from 'react';
import axios from "axios";

const Main = () => {
    const [jumlahBuku, setJumlahBuku] = useState(0);
    const [jumlahData, setJumlahData] = useState(0);
    const [jumlahPerpindahan, setJumlahPerpindahan] = useState(0);

    useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/buku`);
        setJumlahBuku(res.data.bukuCs.length);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      }
    };

    fetchData();
  }, []);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/data`);
        setJumlahData(res.data.datas.length);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/perpindahan`);
        setJumlahPerpindahan(res.data.perpindahans.length);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className='bg-gray-300 min-h-screen p-5 text-black shadow-xl/40 border'>
        <div className='mb-5'>
          <p className='text-l font-bold'>》Homepage</p>
        </div>
        <div className="flex flex-wrap gap-5">
            <div className='h-screen w-1/4'>
                <Card className="max-w-[400px] bg-gray-300 text-black rounded-lg p-2 outline-2 outline-offset-2 outline-black">
                    <CardHeader className="flex">
                        <div className="flex flex-col">
                            <p className="text-md">Buku C</p>
                        </div>
                    </CardHeader>
                    <Divider />
                    <CardBody>
                        <p>Total: {jumlahBuku}</p>
                    </CardBody>
                </Card>
            </div>
            <div className='h-screen w-1/4'>
                <Card className="max-w-[400px] bg-gray-300 text-black rounded-lg p-2 outline-2 outline-offset-2 outline-black">
                    <CardHeader className="flex">
                        <div className="flex flex-col">
                            <p className="text-md">Data Tanah</p>
                        </div>
                    </CardHeader>
                    <Divider />
                    <CardBody>
                        <p>Total: {jumlahData}</p>
                    </CardBody>
                </Card>
            </div>
            <div className='h-screen w-1/4'>
                <Card className="max-w-[400px] bg-gray-300 text-black rounded-lg p-2 outline-2 outline-offset-2 outline-black">
                    <CardHeader className="flex">
                        <div className="flex flex-col">
                            <p className="text-md">Perpindahan</p>
                        </div>
                    </CardHeader>
                    <Divider />
                    <CardBody>
                        <p>Total: {jumlahPerpindahan}</p>
                    </CardBody>
                </Card>
            </div>
        </div>
    </div>
  );
};

export default Main;
