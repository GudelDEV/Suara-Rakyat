import { useState, useEffect } from "react";
import { Button, Select } from "antd";
import RiwayatLaporanGrid from "../components/RiwayatLaporanGrid";
import FormLaporanModal from "../components/FormLaporanModal";
import { MegaphoneIcon } from "@heroicons/react/24/outline";
import axios from "axios";
import toast from "react-hot-toast";

export default function RiwayatLaporan() {
  const [openModal, setOpenModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState("All");
  const [dataRiwayat, setDataRiwayat] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId"); // ambil userId dari localStorage
  console.log(userId);

  // ======================
  // FETCH DATA RIWAYAT
  // ======================
  const fetchRiwayat = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5000/api/laporan/user/${userId}`
      );
      if (res.data.success) {
        const mapped = res.data.data.map((l) => ({
          id: l.id,
          judul: l.title,
          isi: l.description,
          alamat: l.lokasi || "-",
          image: l.images?.[0] || "https://source.unsplash.com/800x600/?report",
          tanggal: new Date(l.createdAt).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          }),
          status: l.status,
          komentar: l.tanggapan ? 1 : 0, // kalau ada tanggapan
          nama: l.user?.name || "Anonim",
          raw: l,
        }));
        setDataRiwayat(mapped);
      }
    } catch (err) {
      console.log(err);
      toast.error("Gagal mengambil riwayat laporan!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRiwayat();
  }, [userId]);

  // ======================
  // Filter status
  // ======================
  const filteredData = dataRiwayat.filter((item) => {
    if (filterStatus === "All") return true;
    return item.status === filterStatus;
  });

  // ======================
  // Handle submit laporan baru
  // ======================
  const handleSubmit = async (values) => {
    const formData = new FormData();
    formData.append("title", values.judul);
    formData.append("description", values.isi);
    formData.append("userId", userId);
    formData.append("alamat", values.lokasi || "");
    if (values.gambar) {
      values.gambar.forEach((file) =>
        formData.append("images", file.originFileObj)
      );
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/laporan",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      if (res.data.success) {
        toast.success("Laporan berhasil dibuat!");
        fetchRiwayat(); // refresh data setelah submit
        setOpenModal(false);
      }
    } catch (err) {
      console.log(err);
      toast.error("Gagal membuat laporan");
    }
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
              { label: "Semua", value: "All" },
              { label: "Pending", value: "Pending" },
              { label: "Belum direspons", value: "Belum direspons" },
              {
                label: "Sudah diberikan tanggapan",
                value: "Sudah diberikan tanggapan",
              },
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

      <RiwayatLaporanGrid laporan={filteredData} loading={loading} />

      <FormLaporanModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
