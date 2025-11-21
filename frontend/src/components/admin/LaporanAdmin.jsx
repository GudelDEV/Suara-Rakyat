import { Card, Button } from 'antd';

const laporanDummy = [
  { id: 1, judul: 'Jalan Rusak', isi: 'Jalan rusak di Sukamaju', createdByAdmin: true },
  { id: 2, judul: 'Lampu Mati', isi: 'Lampu mati di Kenanga', createdByAdmin: false },
];

export default function LaporanAdmin() {
  const handleHapus = (id) => alert(`Hapus laporan id: ${id}`);

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {laporanDummy.map((lap) => (
        <Card
          key={lap.id}
          title={lap.judul}
        >
          <p>{lap.isi}</p>
          {lap.createdByAdmin && (
            <Button
              danger
              onClick={() => handleHapus(lap.id)}
              className="mt-2"
            >
              Hapus
            </Button>
          )}
        </Card>
      ))}
    </div>
  );
}
