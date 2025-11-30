/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { Button, Card, Progress, Modal, Form, Input, Rate } from "antd";
import Slider from "react-slick";
import { MegaphoneIcon } from "@heroicons/react/24/outline";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import toast from "react-hot-toast";
import korupsi from "../assets/korupsi.jpg";
import jalanRusak from "../assets/jalan-rusak.jpeg";
import sampah_dipasar from "../assets/sampah-dipasar.jpeg";
const laporanDummy = [
  {
    id: 1,
    judul: "Jalan Rusak di Sukamaju",
    isi: "Jalan sudah rusak beberapa bulan dan berbahaya bagi pengendara motor.",
    image: jalanRusak,
    status: "Pending",
  },
  {
    id: 2,
    judul: "Korupsi",
    isi: "Lampu di jalan Kenanga mati sejak minggu lalu.",
    image: korupsi,
    status: "Sudah diberikan tanggapan",
  },
  {
    id: 3,
    judul: "Sampah Menumpuk di Pasar",
    isi: "Sampah belum diangkut di pasar Sukamaju.",
    image: sampah_dipasar,
    status: "Belum direspons",
  },
];

// const testimonials = [
//   {
//     id: 1,
//     name: "Andi",
//     comment:
//       "Aplikasi ini memudahkan masyarakat untuk menyampaikan keluhan dengan cepat.",
//   },
//   {
//     id: 2,
//     name: "Siti",
//     comment: "Saya merasa aspirasi saya diperhatikan oleh pihak kejaksaan.",
//   },
// ];

export default function Home() {
  const navigate = useNavigate();
  const [dataLaporan] = useState(laporanDummy);
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [approvedTestimonials, setApprovedTestimonials] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    console.log(userId);

    const token = localStorage.getItem("token");

    if (userId) {
      axios
        .get(`http://localhost:5000/api/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setUser(res.data))
        .finally(() => setLoadingUser(false));
    } else {
      setLoadingUser(false);
    }
  }, []);

  useEffect(() => {
    const fetchApprovedTestimonials = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5000/api/testimonials/filter",
          { status: "Approved" } // kirim status lewat body
        );
        console.log(res.data.data);

        if (res.data.success) {
          setApprovedTestimonials(res.data.data);
        } else {
          console.error("Gagal fetch testimonial:", res.data.message);
        }
      } catch (err) {
        console.error("Error fetching testimonials:", err);
      }
    };

    fetchApprovedTestimonials();
  }, []);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  const countByStatus = (status) =>
    dataLaporan.filter((l) => l.status === status).length;

  const [testimonialModalOpen, setTestimonialModalOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const [form] = Form.useForm();

  const handleTestimonialClick = () => {
    if (loadingUser) return; // tunggu data user selesai load
    if (!user) {
      setLoginModalOpen(true);
    } else {
      setTestimonialModalOpen(true);
    }
  };

  const handleSubmitTestimonial = async (values) => {
    const userId = localStorage.getItem("userId");

    try {
      const res = await axios.post("http://localhost:5000/api/testimonials", {
        name: values.name,
        content: values.content,
        rating: values.rating,
        userId: userId ? Number(userId) : null,
        email: user.email,
      });

      if (res.data.success) {
        toast.success(
          "Testimonial berhasil dikirim! Menunggu persetujuan admin."
        );
        setTestimonialModalOpen(false);
        form.resetFields();
      }
    } catch (err) {
      console.error(err);
      toast.error("Gagal mengirim testimonial!");
    }
  };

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
          onClick={() => navigate("/daftar-laporan")}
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
                className="h-64 md:h-[400px] w-full object-cover rounded-xl"
              />
            }
            className="mx-2 rounded-xl"
          >
            <Card.Meta
              title={laporan.judul}
              description={
                <p className="text-sm line-clamp-2">{laporan.isi}</p>
              }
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
              description={
                <p className="text-sm line-clamp-3">{laporan.isi}</p>
              }
            />
          </Card>
        ))}
      </div>

      {/* Tentang Kejaksaan */}
      <div className="bg-teal-50 p-6 rounded-xl space-y-4">
        <h2 className="text-2xl font-bold">Tentang Kejaksaan</h2>
        <p className="text-gray-700">
          Kejaksaan adalah institusi penegak hukum yang bertugas melakukan
          penyelidikan, penuntutan, dan pengawasan hukum demi terciptanya
          keadilan di masyarakat.
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Menangani kasus pidana dan perdata.</li>
          <li>Mengawasi jalannya hukum dan penerapan keadilan.</li>
          <li>
            Menyediakan layanan pengaduan masyarakat terkait pelanggaran hukum.
          </li>
        </ul>
        <Button type="primary" className="mt-2 bg-teal-600 hover:bg-teal-700">
          Pelajari Lebih Lanjut
        </Button>
      </div>

      {/* Statistik Laporan */}
      <div className="grid md:grid-cols-3 gap-6 text-center">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold">Pending</h3>
          <Progress
            type="circle"
            percent={(countByStatus("Pending") / dataLaporan.length) * 100}
            width={80}
          />
          <p>{countByStatus("Pending")} Laporan</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold">Belum direspons</h3>
          <Progress
            type="circle"
            percent={
              (countByStatus("Belum direspons") / dataLaporan.length) * 100
            }
            width={80}
          />
          <p>{countByStatus("Belum direspons")} Laporan</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold">Sudah diberikan tanggapan</h3>
          <Progress
            type="circle"
            percent={
              (countByStatus("Sudah diberikan tanggapan") /
                dataLaporan.length) *
              100
            }
            width={80}
          />
          <p>{countByStatus("Sudah diberikan tanggapan")} Laporan</p>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-center">Apa Kata Masyarakat</h2>

        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          modules={[Autoplay]}
          className="mySwiper"
        >
          {approvedTestimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="bg-white p-4 rounded-xl shadow-md w-80">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold">{t.name}</p>
                  <Rate disabled defaultValue={t.rating} />
                </div>
                <p className="text-gray-500 text-sm mb-2">{t.email}</p>
                <p className="text-gray-700 italic">"{t.content}"</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Testimonial CTA */}
      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold">Berikan Testimonial Anda</h2>
        <p className="text-gray-600 mb-4">
          Sampaikan feedback Anda mengenai pengalaman menggunakan website.
        </p>
        <Button
          type="primary"
          className="bg-teal-600 hover:bg-teal-700 flex items-center mx-auto"
          icon={<MegaphoneIcon className="w-5 h-5 mr-1" />}
          onClick={handleTestimonialClick}
        >
          Berikan Testimonial
        </Button>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold">Sampaikan Aspirasi Anda Sekarang</h2>
        <p className="text-gray-600 mb-4">
          Laporkan masalah atau keluhan di wilayah Anda dengan cepat dan mudah
          melalui aplikasi Suara Rakyat.
        </p>
        <Button
          type="primary"
          className="bg-teal-600 hover:bg-teal-700 flex items-center mx-auto"
          icon={<MegaphoneIcon className="w-5 h-5 mr-1" />}
        >
          Buat Laporan
        </Button>
      </div>

      {/* Modal login jika belum login */}
      <Modal
        title="Anda Belum Login"
        open={loginModalOpen}
        onCancel={() => setLoginModalOpen(false)}
        footer={[
          <Button key="cancel" onClick={() => setLoginModalOpen(false)}>
            Batal
          </Button>,
          <Button key="login" type="primary" onClick={() => navigate("/login")}>
            Login
          </Button>,
        ]}
      >
        <p>Anda harus login terlebih dahulu untuk memberikan testimonial.</p>
      </Modal>

      {/* Modal form testimonial jika sudah login */}
      <Modal
        title="Berikan Testimonial"
        open={testimonialModalOpen}
        onCancel={() => setTestimonialModalOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmitTestimonial}>
          <Form.Item
            label="Nama"
            name="name"
            rules={[{ required: true, message: "Masukkan nama Anda!" }]}
            initialValue={user?.name || ""}
          >
            <Input placeholder="Nama Anda" />
          </Form.Item>

          <Form.Item
            label="Komentar"
            name="content"
            rules={[{ required: true, message: "Masukkan komentar!" }]}
          >
            <Input.TextArea placeholder="Tulis testimonial Anda..." rows={4} />
          </Form.Item>

          <Form.Item label="Rating" name="rating">
            <Rate />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
