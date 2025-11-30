import { Typography, Tag, Space } from "antd";
import dayjs from "dayjs";
import "dayjs/locale/id";
dayjs.locale("id");

const { Title, Text } = Typography;

export default function DetailHeader({ laporan }) {
  if (!laporan) return null;

  const tanggalFormatted = dayjs(laporan.createdAt).format(
    "DD MMMM YYYY, HH:mm"
  );

  // WARNA STATUS
  const statusColor = {
    "Belum direspons": "default", // abu-abu
    Diupdate: "blue", // biru untuk menunjukkan ada perubahan tanggapan
    "Sudah direspons": "green", // hijau jelas, sudah selesai
    Ditolak: "red", // merah
  };

  return (
    <div className="mb-8">
      <Space direction="vertical" size={2}>
        {/* KATEGORI */}
        <Tag color="blue">{laporan.kategori}</Tag>

        {/* JUDUL */}
        <Title level={2}>{laporan.title}</Title>

        {/* USER + TANGGAL */}
        <Text type="secondary">
          Dilaporkan oleh <strong>{laporan.user?.name}</strong> •{" "}
          {tanggalFormatted}
        </Text>

        {/* STATUS */}
        <Tag color={statusColor[laporan.status] || "default"}>
          {laporan.status || "Belum direspons"}
        </Tag>
      </Space>
    </div>
  );
}
