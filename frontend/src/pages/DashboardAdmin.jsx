import { useState, useEffect } from "react";
import { Card, Row, Col } from "antd";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import axios from "axios";
import toast from "react-hot-toast";

export default function ContentsDashboard() {
  const [laporanData, setLaporanData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLaporan = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/laporan");
      if (res.data.success) {
        setLaporanData(res.data.data);
      }
    } catch (err) {
      console.log(err);
      toast.error("Gagal mengambil data laporan!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLaporan();
  }, []);

  // ======================
  // Hitung summary
  // ======================
  const totalMasuk = laporanData.length;
  const totalDitanggapi = laporanData.filter((l) =>
    ["Sudah direspons", "Diupdate"].includes(l.status)
  ).length;
  const totalPending = totalMasuk - totalDitanggapi;

  const cardData = [
    {
      title: "Laporan Masuk",
      value: totalMasuk,
      icon: <ChatBubbleLeftRightIcon className="w-6 h-6 text-white" />,
      color: "bg-teal-600",
    },
    {
      title: "Laporan Ditanggapi",
      value: totalDitanggapi,
      icon: <CheckCircleIcon className="w-6 h-6 text-white" />,
      color: "bg-green-500",
    },
    {
      title: "Laporan Pending",
      value: totalPending,
      icon: <ClockIcon className="w-6 h-6 text-white" />,
      color: "bg-orange-500",
    },
  ];

  // ======================
  // Data untuk chart bulanan
  // ======================
  const chartData = [];
  laporanData.forEach((l) => {
    const month = new Date(l.createdAt).toLocaleString("default", {
      month: "short",
    });

    let entry = chartData.find((c) => c.name === month);
    if (!entry) {
      entry = { name: month, masuk: 0, tanggapan: 0, pending: 0 };
      chartData.push(entry);
    }

    entry.masuk += 1;
    if (["Sudah direspons", "Diupdate"].includes(l.status)) {
      entry.tanggapan += 1;
    } else {
      entry.pending += 1;
    }
  });

  return (
    <div className="space-y-6">
      {/* Cards Ringkasan */}
      <Row gutter={[16, 16]}>
        {cardData.map((card, index) => (
          <Col key={index} xs={24} sm={12} md={8}>
            <Card className="flex items-center p-4 rounded-xl shadow-md hover:shadow-lg transition">
              <div className={`p-3 rounded-full ${card.color} mr-4`}>
                {card.icon}
              </div>
              <div>
                <p className="text-gray-500">{card.title}</p>
                <h2 className="text-2xl font-bold">{card.value}</h2>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Grafik Laporan */}
      <Card title="Statistik Laporan Bulanan" className="rounded-xl shadow-md">
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="masuk" fill="#14b8a6" name="Laporan Masuk" />
              <Bar
                dataKey="tanggapan"
                fill="#22c55e"
                name="Laporan Ditanggapi"
              />
              <Bar dataKey="pending" fill="#f97316" name="Laporan Pending" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
