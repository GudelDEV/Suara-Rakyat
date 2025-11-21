import { useState } from 'react';
import { Button, Select } from 'antd';
import { MegaphoneIcon } from '@heroicons/react/24/outline';
import LaporanGrid from '../components/LaporanGrid.jsx';
import { laporan } from '../data/laporan.js';
import FormLaporanModal from '../components/FormLaporanModal.jsx';
import dayjs from 'dayjs';

const { Option } = Select;

export default function LaporanPage() {
  const [openModal, setOpenModal] = useState(false);
  const [dataLaporan, setDataLaporan] = useState(laporan);
  const [filterStatus, setFilterStatus] = useState('Semua');

  const handleSubmit = (values) => {
    const newData = {
      id: Date.now(),
      judul: values.judul,
      kategori: values.kategori,
      isi: values.isi,
      lokasi: values.lokasi,
      gambar: values.gambar || [],
      tanggal: new Date().toISOString(),
      status: 'Belum dikirim', // default status laporan baru
    };

    setDataLaporan([newData, ...dataLaporan]);
    setOpenModal(false);
    console.log('Laporan terkirim:', newData);
  };

  // Filter laporan berdasarkan status
  const filteredLaporan = dataLaporan.filter((item) => {
    if (filterStatus === 'Semua') return true;

    if (filterStatus === 'New') {
      const reportDate = dayjs(item.tanggal, 'DD MMMM YYYY');
      return dayjs().diff(reportDate, 'month') < 1;
    }

    return item.status === filterStatus;
  });

  return (
    <div className="px-4 py-6 max-w-7xl mx-auto">
      {/* Header / Hero */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Laporan <span className="text-teal-500">Masyarakat</span>
          </h1>
          <p className="text-gray-600 mt-1 text-sm">Lihat laporan masyarakat dan sampaikan aspirasimu dengan mudah.</p>
        </div>

        <div className="flex gap-3">
          {/* Filter status */}
          <Select
            value={filterStatus}
            onChange={(value) => setFilterStatus(value)}
            style={{ width: 180 }}
          >
            <Option value="Semua">Semua</Option>
            <Option value="New">New</Option>
            <Option value="Sudah direspons">Sudah direspons</Option>
            <Option value="Belum dikirim">Belum dikirim</Option>
          </Select>

          {/* Button buat laporan */}
          <Button
            type="primary"
            className="bg-teal-600 hover:bg-teal-700 flex items-center gap-1"
            onClick={() => setOpenModal(true)}
            icon={<MegaphoneIcon className="w-5 h-5" />}
          >
            Buat Laporan
          </Button>
        </div>
      </div>

      {/* Render laporan */}
      <LaporanGrid laporan={filteredLaporan} />

      {/* Modal form */}
      <FormLaporanModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={handleSubmit}
      />

      <div className="h-24 md:hidden"></div>
    </div>
  );
}
