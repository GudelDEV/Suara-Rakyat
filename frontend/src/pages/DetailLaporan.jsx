import { useState } from 'react';
import { Row, Col } from 'antd';

import DetailHeader from '../components/detail/DetailHeader';
import DetailLaporanCard from '../components/detail/DetailLaporanCard.jsx';
import DetailResponseCard from '../components/detail/DetailResponses.jsx';
import DetailComments from '../components/detail/DetailComments';
import DetailAddComment from '../components/detail/DetailAddComment';

export default function DetailLaporan() {
  const laporan = {
    judul: 'Parkir Liar Tidak Wajar',
    tanggal: '2025-01-02',
    kategori: 'Fasilitas Umum',
    userName: 'Anonim',
    isi: 'Terdapat oknum yang menarik biaya parkir tidak sesuai ketentuan. Kejadian ini terjadi setiap hari dan membuat warga resah.',
    lokasi: 'Depan Minimarket Sumber Rejeki',
    gambar: [
      'https://source.unsplash.com/800x600/?parking,street',
      'https://source.unsplash.com/300x300/?parking',
      'https://source.unsplash.com/300x301/?motorcycle',
    ],
  };

  const responses = [
    {
      adminName: 'Admin Kecamatan',
      tanggal: '2025-01-03',
      text: '<p>Kami sudah menindaklanjuti laporan ini. Petugas sudah dikirim ke lokasi untuk investigasi.</p>',
      images: ['https://source.unsplash.com/300x300/?police', 'https://source.unsplash.com/301x300/?government'],
      file: 'surat-tindaklanjut.pdf',
    },
  ];

  const [comments, setComments] = useState([
    {
      userName: 'Budi',
      tanggal: '2025-01-04',
      text: 'Benar, saya juga pernah kena pungli di sana.',
    },
  ]);

  const addComment = (text) => {
    setComments([
      {
        userName: 'User Login',
        tanggal: '2025-01-08',
        text,
      },
      ...comments,
    ]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      {/* HEADER */}
      <DetailHeader laporan={laporan} />

      {/* GRID LAPORAN + TANGGAPAN */}
      <Row
        gutter={[24, 24]}
        align="stretch"
      >
        <Col
          xs={24}
          lg={12}
        >
          <DetailLaporanCard
            laporan={laporan}
            className="h-full"
          />
        </Col>

        <Col
          xs={24}
          lg={12}
        >
          <DetailResponseCard
            responses={responses}
            className="h-full"
          />
        </Col>
      </Row>

      {/* KOMENTAR */}
      <DetailComments comments={comments} />

      {/* INPUT KOMENTAR */}
      <DetailAddComment onSubmit={addComment} />
    </div>
  );
}
