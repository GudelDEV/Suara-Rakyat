import { useState, useEffect } from "react";
import { Table, Tag, Button, Input, Space, Card, Row, Col } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import DetailLaporanModal from "../components/admin/DetailLaporanModal";
import TanggapanModal from "../components/admin/TanggapanModal";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

export default function LaporanMasuk() {
  const [searchText, setSearchText] = useState("");
  const [laporan, setLaporan] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedLaporan, setSelectedLaporan] = useState(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [tanggapanModalVisible, setTanggapanModalVisible] = useState(false);

  // ========================
  // FETCH DATA LAPORAN
  // ========================
  const fetchLaporan = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/laporan");

      if (res.data.success) {
        const mapped = res.data.data.map((l) => ({
          id: l.id,
          pelapor: l.user?.name || "Tidak diketahui",
          judul: l.title,
          kategori: l.kategori,
          isi: l.description,
          tanggal: new Date(l.createdAt).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          }),
          status: l.status, // <- langsung ambil dari DB
          gambar: l.images || [],
          file: l.files || [],
          raw: l,
        }));

        setLaporan(mapped);
      }
    } catch (error) {
      console.log(error);
      toast.error("Gagal mengambil laporan!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLaporan();
  }, []);

  // ========================
  // FILTER SEARCH
  // ========================
  const filteredLaporan = laporan.filter((l) =>
    l.pelapor.toLowerCase().includes(searchText.toLowerCase())
  );

  // SUMMARY
  const totalLaporan = filteredLaporan.length;
  const sudahDitanggapi = filteredLaporan.filter((l) =>
    ["Sudah direspons", "Diupdate"].includes(l.status)
  ).length;
  const belumDitanggapi = totalLaporan - sudahDitanggapi;

  const summaryCards = [
    {
      title: "Total Laporan",
      value: totalLaporan,
      color: "bg-green-500",
    },
    {
      title: "Sudah Ditanggapi",
      value: sudahDitanggapi,
      color: "bg-blue-500",
    },
    {
      title: "Belum Ditanggapi",
      value: belumDitanggapi,
      color: "bg-red-500",
    },
  ];

  const handleSubmitTanggapan = async (data) => {
    const adminId = localStorage.getItem("userId");
    try {
      const formData = new FormData();
      formData.append("content", data.tanggapan);
      formData.append("adminId", adminId);

      // FILE BARU
      data.images.forEach((file) => {
        if (file.originFileObj) {
          formData.append("images", file.originFileObj);
        }
      });

      data.files.forEach((file) => {
        if (file.originFileObj) {
          formData.append("files", file.originFileObj);
        }
      });

      let url = "";
      let method = "";

      if (data.isUpdate) {
        url = `http://localhost:5000/api/tanggapan/update/${data.laporanId}`;
        method = axios.put;
      } else {
        url = `http://localhost:5000/api/tanggapan`;
        formData.append("laporanId", data.laporanId);
        method = axios.post;
      }

      const res = await method(url, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        toast.success(
          data.isUpdate
            ? "Tanggapan berhasil diperbarui!"
            : "Tanggapan berhasil disimpan!"
        );
        fetchLaporan();
        setTanggapanModalVisible(false);
      }
    } catch (err) {
      console.log(err);
      toast.error("Terjadi kesalahan saat menyimpan tanggapan");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Laporan Masuk</h1>

      {/* Summary cards */}
      <Row gutter={[16, 16]} className="mb-6">
        {summaryCards.map((card) => (
          <Col xs={24} sm={8} key={card.title}>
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
        loading={loading}
        columns={[
          {
            title: "Pelapor",
            dataIndex: "pelapor",
          },
          {
            title: "Judul",
            dataIndex: "judul",
          },
          {
            title: "Tanggal",
            dataIndex: "tanggal",
          },
          {
            title: "kategori",
            dataIndex: "kategori",
          },
          {
            title: "Status",
            dataIndex: "status",
            render: (status) => {
              let color;
              switch (status) {
                case "Belum direspons":
                  color = "orange";
                  break;
                case "Diupdate":
                  color = "gold";
                  break;
                case "Selesai":
                  color = "green";
                  break;
                default:
                  color = "default";
              }
              return <Tag color={color}>{status}</Tag>;
            },
          },
          {
            title: "Aksi",
            render: (_, record) => {
              const isSudahDitanggapi = [
                "Sudah direspons",
                "Diupdate",
              ].includes(record.status);

              return (
                <Space>
                  <Button
                    size="small"
                    type="primary"
                    onClick={() => {
                      setSelectedLaporan(record.raw);
                      setDetailModalVisible(true);
                    }}
                  >
                    Detail
                  </Button>

                  {isSudahDitanggapi ? (
                    <>
                      <Link to={`/detail-laporan/${record.id}`}>
                        <Button size="small">Lihat Tanggapan</Button>
                      </Link>

                      <Button
                        size="small"
                        type="dashed"
                        onClick={() => {
                          setSelectedLaporan({ ...record.raw, isUpdate: true });
                          setTanggapanModalVisible(true);
                        }}
                      >
                        Update
                      </Button>
                    </>
                  ) : (
                    <Button
                      size="small"
                      onClick={() => {
                        setSelectedLaporan({ ...record.raw, isUpdate: false });
                        setTanggapanModalVisible(true);
                      }}
                    >
                      Tanggapi
                    </Button>
                  )}
                </Space>
              );
            },
          },
        ]}
        dataSource={filteredLaporan}
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      {/* MODAL DETAIL */}
      <DetailLaporanModal
        visible={detailModalVisible}
        laporan={selectedLaporan}
        onClose={() => setDetailModalVisible(false)}
      />

      {/* MODAL TANGGAPAN */}
      <TanggapanModal
        visible={tanggapanModalVisible}
        laporan={selectedLaporan}
        onClose={() => setTanggapanModalVisible(false)}
        onSubmit={handleSubmitTanggapan}
      />
    </div>
  );
}
