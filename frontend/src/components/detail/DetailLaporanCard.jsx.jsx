import {
  Card,
  Typography,
  Image,
  Divider,
  Row,
  Col,
  Skeleton,
  Empty,
} from "antd";
import {
  FileOutlined,
  FilePdfOutlined,
  FileImageOutlined,
  FileWordOutlined,
  FileExcelOutlined,
  FileZipOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import "dayjs/locale/id";
dayjs.locale("id");

const { Title, Text, Paragraph } = Typography;

export default function DetailLaporanCard({ laporan }) {
  if (!laporan) {
    return (
      <Card title="Laporan Masyarakat" className="shadow-sm rounded-xl">
        <Skeleton active paragraph={{ rows: 6 }} />
      </Card>
    );
  }

  const tanggalFormatted = dayjs(laporan.createdAt).format(
    "DD MMMM YYYY, HH:mm"
  );

  // FUNGSI PILIH ICON FILE
  const getFileIcon = (filename) => {
    const ext = filename.split(".").pop().toLowerCase();

    switch (ext) {
      case "pdf":
        return <FilePdfOutlined style={{ color: "red" }} />;
      case "jpg":
      case "jpeg":
      case "png":
        return <FileImageOutlined style={{ color: "green" }} />;
      case "doc":
      case "docx":
        return <FileWordOutlined style={{ color: "#2954C2" }} />;
      case "xls":
      case "xlsx":
        return <FileExcelOutlined style={{ color: "green" }} />;
      case "zip":
      case "rar":
        return <FileZipOutlined style={{ color: "purple" }} />;
      default:
        return <FileOutlined />;
    }
  };

  return (
    <Card
      title="Laporan Masyarakat Kuningan"
      className="shadow-sm rounded-xl flex flex-col h-full"
      styles={{
        body: { display: "flex", flexDirection: "column", height: "100%" },
      }}
    >
      <div className="flex-1">
        {/* NAMA & TANGGAL */}
        <Text strong>Dilaporkan oleh:</Text> {laporan.user?.name || "-"} <br />
        <Text type="secondary">{tanggalFormatted}</Text>
        <Divider />
        {/* LOKASI */}
        <Title level={5}>Lokasi Kejadian</Title>
        <Text>{laporan.lokasi || "Tidak ada lokasi yang disertakan."}</Text>
        <Divider />
        {/* DESKRIPSI */}
        <Title level={5}>Deskripsi</Title>
        <Paragraph>
          {laporan.description || "Belum ada deskripsi laporan."}
        </Paragraph>
        <Divider />
        {/* FOTO */}
        <Title level={5}>Foto Bukti</Title>
        {laporan.images?.length > 0 ? (
          <Image.PreviewGroup>
            <Row gutter={[8, 8]}>
              {laporan.images.map((src, i) => (
                <Col span={8} key={i}>
                  <Image
                    src={`http://localhost:5000/imageBook/${src}`}
                    className="rounded-md"
                  />
                </Col>
              ))}
            </Row>
          </Image.PreviewGroup>
        ) : (
          <Empty description="Tidak ada foto bukti" />
        )}
        <Divider />
        {/* FILE */}
        <Title level={5}>File Lampiran</Title>
        {laporan.files?.length > 0 ? (
          <ul className="list-none ml-1">
            {laporan.files.map((fileName, i) => (
              <li key={i} className="my-1">
                <a
                  href={`http://localhost:5000/fileBook/${fileName}`}
                  download
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-800 underline cursor-pointer"
                >
                  {getFileIcon(fileName)} {fileName}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <Empty description="Tidak ada file lampiran" />
        )}
      </div>
    </Card>
  );
}
