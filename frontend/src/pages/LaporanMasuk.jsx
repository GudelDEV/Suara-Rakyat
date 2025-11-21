import { useState } from 'react';
import { Table, Tag, Button, Input, Space, Card, Row, Col, Avatar } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import DetailLaporanModal from '../components/admin/DetailLaporanModal';
import TanggapanModal from '../components/admin/TanggapanModal';

// Dummy data dengan multiple images dari Unsplash
const laporanDummy = [
  {
    id: 1,
    pelapor: 'Budi Santoso',
    judul: 'Jalan Rusak di Sukamaju',
    isi: 'Jalan sudah rusak beberapa bulan dan berbahaya bagi pengendara motor.',
    status: 'Pending',
    tanggal: '2025-11-17',
    gambar: ['https://source.unsplash.com/400x300/?road,crack', 'https://source.unsplash.com/400x300/?street,damage'],
    file: '/path/to/file.pdf',
    catatan: 'Tolong cepat ditangani',
  },
  {
    id: 2,
    pelapor: 'Siti Aminah',
    judul: 'Lampu Jalan Mati',
    isi: 'Lampu di jalan Kenanga mati sejak minggu lalu.',
    status: 'Sudah Diberikan Tanggapan',
    tanggal: '2025-11-16',
    gambar: ['https://source.unsplash.com/400x300/?streetlight'],
  },
  {
    id: 3,
    pelapor: 'Agus Setiawan',
    judul: 'Sampah Menumpuk di Pasar',
    isi: 'Sampah belum diangkut di pasar Sukamaju.',
    status: 'Belum Direspons',
    tanggal: '2025-11-15',
    gambar: ['https://source.unsplash.com/400x300/?trash'],
  },
];

export default function LaporanMasuk() {
  const [searchText, setSearchText] = useState('');
  const [selectedLaporan, setSelectedLaporan] = useState(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [tanggapanModalVisible, setTanggapanModalVisible] = useState(false);

  const handleDetail = (laporan) => {
    setSelectedLaporan(laporan);
    setDetailModalVisible(true);
  };

  const handleTanggapi = (laporan) => {
    setSelectedLaporan(laporan);
    setTanggapanModalVisible(true);
  };

  const handleSubmitTanggapan = (values) => {
    alert(`Tanggapan berhasil dikirim: ${values.tanggapan}`);
    setTanggapanModalVisible(false);
  };

  const filteredLaporan = laporanDummy.filter((l) => l.pelapor.toLowerCase().includes(searchText.toLowerCase()));

  // Summary
  const totalLaporan = filteredLaporan.length;
  const sudahDitanggapi = filteredLaporan.filter((l) => l.status === 'Sudah Diberikan Tanggapan').length;
  const belumDitanggapi = totalLaporan - sudahDitanggapi;

  const summaryCards = [
    {
      title: 'Total Laporan Hari Ini',
      value: totalLaporan,
      color: 'bg-green-500',
    },
    {
      title: 'Sudah Ditanggapi',
      value: sudahDitanggapi,
      color: 'bg-blue-500',
    },
    {
      title: 'Belum Ditanggapi',
      value: belumDitanggapi,
      color: 'bg-red-500',
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Laporan Masuk</h1>

      {/* Summary cards */}
      <Row
        gutter={[16, 16]}
        className="mb-6"
      >
        {summaryCards.map((card) => (
          <Col
            xs={24}
            sm={8}
            key={card.title}
          >
            <Card
              bordered={false}
              hoverable
              className={`${card.color} text-white shadow-lg rounded-xl p-4 flex items-center justify-between`}
            >
              <div>
                <p className="font-semibold">{card.title}</p>
                <p className="text-2xl font-bold">{card.value}</p>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Search */}
      <Input
        placeholder="Cari pelapor..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        prefix={<SearchOutlined />}
        className="mb-4 w-full max-w-sm"
      />

      {/* Table */}
      <Table
        columns={[
          {
            title: 'Pelapor',
            dataIndex: 'pelapor',
            key: 'pelapor',
          },
          {
            title: 'Judul',
            dataIndex: 'judul',
            key: 'judul',
          },
          {
            title: 'Tanggal',
            dataIndex: 'tanggal',
            key: 'tanggal',
          },
          {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
              let color = status === 'Sudah Diberikan Tanggapan' ? 'green' : 'orange';
              return <Tag color={color}>{status}</Tag>;
            },
          },
          {
            title: 'Aksi',
            key: 'aksi',
            render: (_, record) => (
              <Space>
                <Button
                  size="small"
                  type="primary"
                  onClick={() => handleDetail(record)}
                >
                  Detail
                </Button>
                <Button
                  size="small"
                  onClick={() => handleTanggapi(record)}
                >
                  {record.status === 'Sudah Diberikan Tanggapan' ? 'Edit' : 'Tanggapi'}
                </Button>
              </Space>
            ),
          },
        ]}
        dataSource={filteredLaporan}
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      <DetailLaporanModal
        visible={detailModalVisible}
        laporan={selectedLaporan}
        onClose={() => setDetailModalVisible(false)}
      />

      <TanggapanModal
        visible={tanggapanModalVisible}
        laporan={selectedLaporan}
        onClose={() => setTanggapanModalVisible(false)}
        onSubmit={handleSubmitTanggapan}
      />
    </div>
  );
}
