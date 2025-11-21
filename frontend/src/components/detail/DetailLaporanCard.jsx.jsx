import { Card, Typography, Image, Divider, Row, Col } from 'antd';
const { Title, Text, Paragraph } = Typography;

export default function DetailLaporanCard({ laporan }) {
  return (
    <Card
      title="Laporan Masyarakat"
      className="shadow-sm rounded-xl flex flex-col h-full"
      bodyStyle={{ display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <div className="flex-1">
        <Text strong>Dilaporkan oleh:</Text> {laporan.userName} <br />
        <Text type="secondary">{laporan.tanggal}</Text>
        <Divider />
        <Title level={5}>Lokasi Kejadian</Title>
        <Text>{laporan.lokasi}</Text>
        <Divider />
        <Title level={5}>Deskripsi</Title>
        <Paragraph className="mb-2">{laporan.isi}</Paragraph>
        <Divider />
        <Title level={5}>Foto Bukti</Title>
        <Image.PreviewGroup>
          <Row gutter={[8, 8]}>
            {laporan.gambar.map((src, i) => (
              <Col
                span={8}
                key={i}
              >
                <Image
                  src={src}
                  className="rounded-md"
                />
              </Col>
            ))}
          </Row>
        </Image.PreviewGroup>
      </div>
    </Card>
  );
}
