import { useState } from 'react';
import { Pagination } from 'antd';
import CardRiwayatLaporan from './cards/CardRiwayatLaporan';

export default function RiwayatLaporanGrid({ laporan }) {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6; // jumlah card per halaman

  // Hitung data yang tampil di halaman sekarang
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentData = laporan.slice(startIndex, endIndex);

  return (
    <div>
      {/* Grid Card */}
      <div className="flex flex-wrap gap-4">
        {currentData.map((item) => (
          <CardRiwayatLaporan
            key={item.id}
            item={item}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-6">
        <Pagination
          current={currentPage}
          pageSize={pageSize}
          total={laporan.length}
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false}
        />
      </div>
    </div>
  );
}
