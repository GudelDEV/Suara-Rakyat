// src/components/LaporanGrid.jsx
import { useEffect, useState } from 'react';

import { Pagination } from 'antd';
import CardLaporan from './cards/CardLaporan';

export default function LaporanGrid({ laporan }) {
  const [perPage, setPerPage] = useState(9);
  const [currentPage, setCurrentPage] = useState(1);

  // Responsive perPage
  const updatePerPage = () => {
    if (window.innerWidth < 640) setPerPage(6);
    else if (window.innerWidth < 1024) setPerPage(8);
    else setPerPage(9);
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      //   updatePerPage();
      window.addEventListener('resize', updatePerPage);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('resize', updatePerPage);
      }
    };
  }, []);

  const start = (currentPage - 1) * perPage;
  const paginated = laporan.slice(start, start + perPage);

  return (
    <div>
      {/* TAILWIND GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginated.map((item) => (
          <CardLaporan
            key={item.id}
            item={item}
          />
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center mt-6 mb-10">
        <Pagination
          current={currentPage}
          total={laporan.length}
          pageSize={perPage}
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false}
        />
      </div>
    </div>
  );
}

// ======================================================================
// CARD COMPONENT (tinggi seragam, rapi, modern)
// ======================================================================
