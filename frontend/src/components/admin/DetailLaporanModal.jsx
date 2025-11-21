import { Modal, Tag, Image, Row, Col } from 'antd';

export default function DetailLaporanModal({ visible, laporan, onClose }) {
  if (!laporan) return null;

  // Pastikan gambar dalam array
  const images = Array.isArray(laporan.gambar) ? laporan.gambar : laporan.gambar ? [laporan.gambar] : [];

  return (
    <Modal
      visible={visible}
      title={`Detail Laporan: ${laporan.judul}`}
      footer={null}
      onCancel={onClose}
      width={700}
    >
      <div className="mb-4">
        <p>
          <strong>Pelapor:</strong> {laporan.pelapor}
        </p>
        <p>
          <strong>Tanggal:</strong> {laporan.tanggal}
        </p>
        <p>
          <strong>Status:</strong>{' '}
          <Tag
            color={
              laporan.status === 'Sudah Diberikan Tanggapan' ? 'green' : laporan.status === 'Pending' ? 'orange' : 'red'
            }
          >
            {laporan.status}
          </Tag>
        </p>
      </div>

      <div className="mb-4">
        <p>
          <strong>Isi Laporan:</strong>
        </p>
        <p>{laporan.isi}</p>
      </div>

      {images.length > 0 && (
        <div className="mb-4">
          <p>
            <strong>Gambar Lampiran:</strong>
          </p>
          <Row gutter={[8, 8]}>
            {images.map((img, idx) => (
              <Col
                key={idx}
                span={12}
              >
                <Image
                  src={img}
                  alt={`Lampiran ${idx + 1}`}
                  style={{ maxHeight: 200, objectFit: 'cover' }}
                />
              </Col>
            ))}
          </Row>
        </div>
      )}

      {laporan.file && (
        <div className="mb-4">
          <p>
            <strong>File Lampiran:</strong>{' '}
            <a
              href={laporan.file}
              target="_blank"
              rel="noopener noreferrer"
            >
              {laporan.file.split('/').pop()}
            </a>
          </p>
        </div>
      )}

      {laporan.catatan && (
        <div>
          <p>
            <strong>Catatan Pelapor:</strong> {laporan.catatan}
          </p>
        </div>
      )}
    </Modal>
  );
}
