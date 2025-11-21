import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4 text-center">
      <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">Halaman Tidak Ditemukan</h2>
      <p className="text-gray-500 mb-6">Maaf, halaman yang kamu cari tidak tersedia atau telah dihapus.</p>
      <Button
        type="primary"
        className="bg-teal-600 hover:bg-teal-700"
        onClick={() => navigate('/')}
      >
        Kembali ke Beranda
      </Button>
    </div>
  );
}
