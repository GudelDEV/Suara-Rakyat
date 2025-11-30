/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { Button, Select, Modal } from "antd";
import { MegaphoneIcon } from "@heroicons/react/24/outline";
import LaporanGrid from "../components/LaporanGrid.jsx";

import FormLaporanModal from "../components/FormLaporanModal.jsx";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const { Option } = Select;

export default function LaporanPage() {
  const [openModal, setOpenModal] = useState(false);
  const [dataLaporan, setDataLaporan] = useState([]);
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const navigate = useNavigate();

  // ================================
  // 🔥 LOAD USER DARI LOCAL STORAGE
  // ================================
  useEffect(() => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    console.log("UserId localStorage:", userId);

    if (!userId) {
      setLoadingUser(false);
      return;
    }

    axios
      .get(`http://localhost:5000/api/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        console.log(res);

        setUser(res.data); // pastikan backend kirim { user: {...} }
      })
      .catch(() => {
        toast.error("Gagal mengambil data user.");
      })
      .finally(() => setLoadingUser(false));
  }, []);

  // Load Data Laporan

  const getLaporan = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/laporan");
      console.log(res);

      if (!res.data.success) return;

      const formatted = res.data.data.map((item) => ({
        id: item.id,
        judul: item.title,
        isi: item.description,
        alamat: item.lokasi,
        tanggal: dayjs(item.createdAt).format("DD MMMM YYYY"),
        nama: item.user?.name || "Anonim",
        image:
          item.images?.length > 0
            ? `http://localhost:5000/imageBook/${item.images[0]}`
            : "/no-image.png",
        komentar: item.komentar?.length || 0,
        status: item.status || "Pending",
      }));

      setDataLaporan(formatted);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    getLaporan();
  }, []);

  // =====================================
  // 🔥 SUBMIT LAPORAN (PASTIKAN userId KIRIM)
  // =====================================
  const handleSubmit = async (values) => {
    try {
      if (!user || !user.id) {
        toast.error("Login dulu bre!");
        return;
      }

      const formData = new FormData();
      formData.append("title", values.judul);
      formData.append("description", values.isi);
      formData.append("lokasi", values.lokasi);
      formData.append("userId", user.id);
      formData.append("kategori", values.kategori);

      if (values.gambar?.length > 0) {
        values.gambar.forEach((file) => {
          formData.append("images", file.originFileObj);
        });
      }

      if (values.files?.length > 0) {
        values.files.forEach((file) => {
          formData.append("files", file.originFileObj);
        });
      }

      await axios.post("http://localhost:5000/api/laporan", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // ⬇️ panggil ulang getLaporan
      await getLaporan();

      setOpenModal(false);
      toast.success("Laporan berhasil dikirim!");
    } catch (err) {
      console.error(err);
      toast.error("Gagal mengirim laporan.");
    }
  };

  // ====================================
  // 🔥 CEK LOGIN SEBELUM BUKA FORM
  // ====================================
  const handleBuatLaporan = () => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      setShowLoginModal(true);
      return;
    }
    setOpenModal(true);
  };

  // =====================================
  // 🔥 FILTER LAPORAN
  // =====================================
  const filteredLaporan = dataLaporan.filter((item) => {
    if (filterStatus === "Semua") return true;

    if (filterStatus === "New") {
      const reportDate = dayjs(item.tanggal, "DD MMMM YYYY");
      return dayjs().diff(reportDate, "month") < 1;
    }

    return item.status === filterStatus;
  });

  return (
    <div className="px-4 py-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Laporan <span className="text-teal-500">Masyarakat</span>
          </h1>
          <p className="text-gray-600 mt-1 text-sm">
            Lihat laporan masyarakat dan sampaikan aspirasimu dengan mudah.
          </p>
        </div>

        <div className="flex gap-3">
          <Select
            value={filterStatus}
            onChange={setFilterStatus}
            style={{ width: 180 }}
          >
            <Option value="Semua">Semua</Option>
            <Option value="New">New</Option>
            <Option value="Sudah direspons">Sudah direspons</Option>
            <Option value="Belum direspons">Belum direspons</Option>
          </Select>

          <Button
            type="primary"
            className="bg-teal-600 hover:bg-teal-700 flex items-center gap-1"
            onClick={handleBuatLaporan}
            icon={<MegaphoneIcon className="w-5 h-5" />}
          >
            Buat Laporan
          </Button>
        </div>
      </div>

      {/* Render laporan */}
      <LaporanGrid laporan={filteredLaporan} />

      {/* Modal Form */}
      <FormLaporanModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={handleSubmit}
      />

      {/* Modal login */}
      <Modal
        title="Login Dulu"
        open={showLoginModal}
        onCancel={() => setShowLoginModal(false)}
        footer={[
          <Button key="cancel" onClick={() => setShowLoginModal(false)}>
            Batal
          </Button>,
          <Button key="login" type="primary" onClick={() => navigate("/login")}>
            Login Sekarang
          </Button>,
        ]}
      >
        <p>Untuk membuat laporan, Anda harus login terlebih dahulu.</p>
      </Modal>

      <div className="h-24 md:hidden"></div>
    </div>
  );
}
