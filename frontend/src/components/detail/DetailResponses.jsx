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
  EnvironmentOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import "dayjs/locale/id";
dayjs.locale("id");

const { Title, Text } = Typography;

export default function DetailResponseCard({ responses }) {
  if (!responses) {
    return (
      <Card title="Tanggapan Kejaksaan" className="shadow-sm rounded-xl">
        <Skeleton active paragraph={{ rows: 6 }} />
      </Card>
    );
  }

  if (!Array.isArray(responses)) responses = [responses];

  if (responses.length === 0) {
    return (
      <Card title="Tanggapan Kejaksaan" className="shadow-sm rounded-xl">
        <div className="py-10 text-center text-gray-400">
          <Empty description="Belum ada tanggapan dari kejaksaan" />
        </div>
      </Card>
    );
  }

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
    <div className="space-y-6">
      {responses.map((item, index) => {
        const tanggalFormatted = dayjs(item.createdAt).format(
          "DD MMMM YYYY, HH:mm"
        );
        return (
          <Card
            key={index}
            title={`Tanggapan Kejaksaan`}
            className="shadow-sm rounded-xl"
            bodyStyle={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            {/* Header */}
            <div className="flex justify-between items-center">
              <Text strong>{item.adminName || "Kejaksaan"}</Text>
              <Text type="secondary" style={{ fontSize: 12 }}>
                <ClockCircleOutlined style={{ marginRight: 4 }} />
                {tanggalFormatted}
              </Text>
            </div>

            {/* Lokasi */}
            <Text type="secondary" style={{ fontSize: 12 }}>
              <EnvironmentOutlined style={{ marginRight: 4 }} />
              {item.location || "Kejaksaan Kuningan, Jawa Barat"}
            </Text>

            <Divider />

            {/* Konten HTML */}
            <div
              style={{ overflowX: "auto" }}
              dangerouslySetInnerHTML={{ __html: item.content }}
            />

            {/* Foto bukti */}
            {item.images?.length > 0 ? (
              <>
                <Divider />
                <Title level={5}>Foto Bukti</Title>
                <Image.PreviewGroup>
                  <Row gutter={[8, 8]}>
                    {item.images.map((src, i) => (
                      <Col span={8} key={i}>
                        <Image
                          src={`http://localhost:5000${src}`}
                          className="rounded-md"
                          style={{
                            width: "100%",
                            height: 120,
                            objectFit: "cover",
                          }}
                        />
                      </Col>
                    ))}
                  </Row>
                </Image.PreviewGroup>
              </>
            ) : (
              <Empty description="Tidak ada foto bukti" />
            )}

            {/* File lampiran */}
            {item.files?.length > 0 ? (
              <>
                <Divider />
                <Title level={5}>File Lampiran</Title>
                <ul className="list-none ml-1">
                  {item.files.map((fileName, i) => (
                    <li key={i} className="my-1">
                      <a
                        href={`http://localhost:5000${fileName}`}
                        download
                        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 underline cursor-pointer"
                      >
                        {getFileIcon(fileName)} {fileName.split("/").pop()}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <Empty description="Tidak ada file lampiran" />
            )}
          </Card>
        );
      })}
    </div>
  );
}
