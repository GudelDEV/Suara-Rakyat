import { useState } from 'react';
import { Button, Card, Progress } from 'antd';
import Slider from 'react-slick';
import { MegaphoneIcon } from '@heroicons/react/24/outline';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const laporanDummy = [
  {
    id: 1,
    judul: 'Jalan Rusak di Sukamaju',
    isi: 'Jalan sudah rusak beberapa bulan dan berbahaya bagi pengendara motor.',
    image: 'https://source.unsplash.com/600x400/?road',
    status: 'Pending',
  },
  {
    id: 2,
    judul: 'Lampu Jalan Mati',
    isi: 'Lampu di jalan Kenanga mati sejak minggu lalu.',
    image: 'https://source.unsplash.com/600x400/?street-light',
    status: 'Sudah diberikan tanggapan',
  },
  {
    id: 3,
    judul: 'Sampah Menumpuk di Pasar',
    isi: 'Sampah belum diangkut di pasar Sukamaju.',
    image: 'https://source.unsplash.com/600x400/?trash',
    status: 'Belum direspons',
  },
];

const testimonials = [
  {
    id: 1,
    name: 'Andi',
    comment: 'Aplikasi ini memudahkan masyarakat untuk menyampaikan keluhan dengan cepat.',
  },
  {
    id: 2,
    name: 'Siti',
    comment: 'Saya merasa aspirasi saya diperhatikan oleh pihak kejaksaan.',
  },
];

export default function Home() {
  const [dataLaporan] = useState(laporanDummy);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  const countByStatus = (status) => dataLaporan.filter((l) => l.status === status).length;

  return (
    <div className="px-4 py-6 max-w-7xl mx-auto space-y-10">
      {/* Hero Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold">
          Suara<span className="text-teal-500">Rakyat</span>
        </h1>
        <p className="mt-2 text-gray-600 text-base md:text-lg">
          Lihat laporan masyarakat dan sampaikan aspirasimu dengan mudah.
        </p>
        <Button
          type="primary"
          className="mt-4 bg-teal-600 hover:bg-teal-700 flex items-center mx-auto"
          icon={<MegaphoneIcon className="w-5 h-5 mr-1" />}
        >
          Buat Laporan
        </Button>
      </div>

      {/* Slider Section */}
      <Slider {...sliderSettings}>
        {dataLaporan.map((laporan) => (
          <Card
            key={laporan.id}
            hoverable
            cover={
              <img
                alt={laporan.judul}
                src={laporan.image}
                className="h-64 md:h-80 w-full object-cover rounded-xl"
              />
            }
            className="mx-2 rounded-xl"
          >
            <Card.Meta
              title={laporan.judul}
              description={<p className="text-sm line-clamp-2">{laporan.isi}</p>}
            />
          </Card>
        ))}
      </Slider>

      {/* Grid Cards Section */}
      <div className="grid md:grid-cols-3 gap-6">
        {dataLaporan.map((laporan) => (
          <Card
            key={laporan.id}
            hoverable
            cover={
              <img
                alt={laporan.judul}
                src={laporan.image}
                className="h-48 w-full object-cover rounded-xl"
              />
            }
            className="rounded-xl"
          >
            <Card.Meta
              title={laporan.judul}
              description={<p className="text-sm line-clamp-3">{laporan.isi}</p>}
            />
          </Card>
        ))}
      </div>

      {/* Tentang Kejaksaan */}
      <div className="bg-teal-50 p-6 rounded-xl space-y-4">
        <h2 className="text-2xl font-bold">Tentang Kejaksaan</h2>
        <p className="text-gray-700">
          Kejaksaan adalah institusi penegak hukum yang bertugas melakukan penyelidikan, penuntutan, dan pengawasan
          hukum demi terciptanya keadilan di masyarakat.
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Menangani kasus pidana dan perdata.</li>
          <li>Mengawasi jalannya hukum dan penerapan keadilan.</li>
          <li>Menyediakan layanan pengaduan masyarakat terkait pelanggaran hukum.</li>
        </ul>
        <Button
          type="primary"
          className="mt-2 bg-teal-600 hover:bg-teal-700"
        >
          Pelajari Lebih Lanjut
        </Button>
      </div>

      {/* Statistik Laporan */}
      <div className="grid md:grid-cols-3 gap-6 text-center">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold">Pending</h3>
          <Progress
            type="circle"
            percent={(countByStatus('Pending') / dataLaporan.length) * 100}
            width={80}
          />
          <p>{countByStatus('Pending')} Laporan</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold">Belum direspons</h3>
          <Progress
            type="circle"
            percent={(countByStatus('Belum direspons') / dataLaporan.length) * 100}
            width={80}
          />
          <p>{countByStatus('Belum direspons')} Laporan</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold">Sudah diberikan tanggapan</h3>
          <Progress
            type="circle"
            percent={(countByStatus('Sudah diberikan tanggapan') / dataLaporan.length) * 100}
            width={80}
          />
          <p>{countByStatus('Sudah diberikan tanggapan')} Laporan</p>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-center">Apa Kata Masyarakat</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white p-4 rounded-xl shadow-md"
            >
              <p className="text-gray-700 italic">"{t.comment}"</p>
              <p className="mt-2 text-gray-900 font-semibold">- {t.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold">Sampaikan Aspirasi Anda Sekarang</h2>
        <p className="text-gray-600 mb-4">
          Laporkan masalah atau keluhan di wilayah Anda dengan cepat dan mudah melalui aplikasi Suara Rakyat.
        </p>
        <Button
          type="primary"
          className="bg-teal-600 hover:bg-teal-700 flex items-center mx-auto"
          icon={<MegaphoneIcon className="w-5 h-5 mr-1" />}
        >
          Buat Laporan
        </Button>
      </div>
    </div>
  );
}
