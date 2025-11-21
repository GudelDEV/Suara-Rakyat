import { useState } from 'react';
import { Button, Select } from 'antd';
import { riwayatLaporanUser } from '../data/laporan';
import RiwayatLaporanGrid from '../components/RiwayatLaporanGrid';
import FormLaporanModal from '../components/FormLaporanModal';
import { MegaphoneIcon } from '@heroicons/react/24/outline';

export default function RiwayatLaporan() {
  const [openModal, setOpenModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');
  const [dataRiwayat, setDataRiwayat] = useState(riwayatLaporanUser); // ← ganti nama state

  const filteredData = dataRiwayat.filter((item) => {
    if (filterStatus === 'All') return true;
    return item.status === filterStatus;
  });

  const handleSubmit = (values) => {
    const newData = {
      id: Date.now(),
      judul: values.judul,
      isi: values.isi,
      alamat: values.lokasi,
      image: values.gambar || 'https://source.unsplash.com/800x600/?report',
      tanggal: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
      status: 'Pending',
      komentar: 0,
      nama: 'Syaidina', // ganti nama user supaya tidak anonim
    };
    setDataRiwayat([newData, ...dataRiwayat]);
    setOpenModal(false);
  };

  return (
    <div className="px-4 py-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold">Riwayat Laporan</h1>

        <div className="flex gap-2">
          <Select
            value={filterStatus}
            onChange={setFilterStatus}
            options={[
              { label: 'Semua', value: 'All' },
              { label: 'Pending', value: 'Pending' },
              { label: 'Belum direspons', value: 'Belum direspons' },
              { label: 'Sudah diberikan tanggapan', value: 'Sudah diberikan tanggapan' },
            ]}
          />

          <Button
            type="primary"
            onClick={() => setOpenModal(true)}
            icon={<MegaphoneIcon className="w-5 h-5 mr-1" />}
          >
            Buat Laporan
          </Button>
        </div>
      </div>

      <RiwayatLaporanGrid laporan={filteredData} />

      <FormLaporanModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
