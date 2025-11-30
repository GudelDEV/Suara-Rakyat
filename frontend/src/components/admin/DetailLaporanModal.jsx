import { Modal, Tag, Image, Row, Col, Divider } from "antd";
import dayjs from "dayjs";
import "dayjs/locale/id";
dayjs.locale("id");

export default function DetailLaporanModal({ visible, laporan, onClose }) {
  if (!laporan) return null;

  const BASE_URL = "http://localhost:5000/imageBook/";
  const formattedDate = dayjs(laporan.createdAt).format("DD MMMM YYYY, HH:mm");

  const images = Array.isArray(laporan.images) ? laporan.images : [];
  const files = Array.isArray(laporan.files) ? laporan.files : [];

  return (
    <Modal
      open={visible}
      title={
        <div>
          <strong>Detail Laporan:</strong> {laporan.title}
        </div>
      }
      footer={null}
      onCancel={onClose}
      width={800}
    >
      {/* DATA PELAPOR */}
      <div className="mb-4">
        <h3>
          <strong>Data Pelapor</strong>
        </h3>
        <p>
          <strong>Nama:</strong> {laporan.user?.name}
        </p>
        <p>
          <strong>Email:</strong> {laporan.user?.email}
        </p>
        <p>
          <strong>Alamat:</strong> {laporan.user?.alamat}
        </p>
        <p>
          <strong>Role:</strong> {laporan.user?.role}
        </p>
      </div>

      <Divider />

      {/* INFORMASI LAPORAN */}
      <div className="mb-4">
        <h3>
          <strong>Informasi Laporan</strong>
        </h3>

        <Row gutter={[12, 12]}>
          <Col span={12}>
            <p>
              <strong>Kategori:</strong>{" "}
              <Tag color="blue">{laporan.kategori}</Tag>
            </p>
          </Col>

          <Col span={12}>
            <p>
              <strong>Status:</strong>{" "}
              <Tag
                color={
                  laporan.status === "Sudah Diberikan Tanggapan"
                    ? "green"
                    : laporan.status === "Belum direspons"
                    ? "red"
                    : "orange"
                }
              >
                {laporan.status}
              </Tag>
            </p>
          </Col>

          <Col span={12}>
            <p>
              <strong>Tanggal Dibuat:</strong> {formattedDate}
            </p>
          </Col>

          <Col span={12}>
            <p>
              <strong>Lokasi:</strong> {laporan.lokasi}
            </p>
          </Col>
        </Row>
      </div>

      <Divider />

      {/* DESKRIPSI */}
      <div className="mb-4">
        <h3>
          <strong>Deskripsi Laporan</strong>
        </h3>
        <p>{laporan.description}</p>
      </div>

      <Divider />

      {/* GAMBAR */}
      {images.length > 0 && (
        <div className="mb-4">
          <h3>
            <strong>Gambar Lampiran</strong>
          </h3>
          <Row gutter={[12, 12]}>
            {images.map((img, i) => (
              <Col span={12} key={i}>
                <Image
                  src={BASE_URL + img}
                  alt={`lampiran-${i}`}
                  style={{
                    width: "100%",
                    height: 200,
                    objectFit: "cover",
                    borderRadius: 8,
                  }}
                />
              </Col>
            ))}
          </Row>
        </div>
      )}

      {/* FILE */}
      {files.length > 0 && (
        <div className="mb-4">
          <h3>
            <strong>File Lampiran</strong>
          </h3>
          {files.map((file, i) => (
            <p key={i}>
              <a href={BASE_URL + file} target="_blank" rel="noreferrer">
                📄 {file}
              </a>
            </p>
          ))}
        </div>
      )}
    </Modal>
  );
}
