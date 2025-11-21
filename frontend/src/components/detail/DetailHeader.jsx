import { Typography, Tag, Space } from 'antd';

const { Title, Text } = Typography;

export default function DetailHeader({ laporan }) {
  return (
    <div className="mb-8">
      <Space
        direction="vertical"
        size={2}
      >
        <Tag color="blue">{laporan.kategori}</Tag>
        <Title level={2}>{laporan.judul}</Title>

        <Text type="secondary">
          Dilaporkan oleh <strong>{laporan.userName}</strong> • {laporan.tanggal}
        </Text>
      </Space>
    </div>
  );
}
