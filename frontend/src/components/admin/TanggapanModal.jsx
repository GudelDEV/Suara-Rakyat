/* eslint-disable react-hooks/rules-of-hooks */
import {
  Modal,
  Form,
  Button,
  Upload,
  Row,
  Col,
  Typography,
  Divider,
  Card,
} from "antd";
import {
  UploadOutlined,
  FileImageOutlined,
  FileAddOutlined,
} from "@ant-design/icons";
import { useState, useEffect } from "react";
import TinyEditor from "./TinyEditor";

const { Title, Text } = Typography;

export default function TanggapanModal({
  visible,
  laporan,
  onClose,
  onSubmit,
}) {
  if (!laporan) return null;

  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [imageList, setImageList] = useState([]);
  const [editorContent, setEditorContent] = useState(
    laporan?.tanggapan?.content || ""
  );

  useEffect(() => {
    if (visible && laporan?.tanggapan) {
      // SET GAMBAR LAMA
      setImageList(
        (laporan.tanggapan.images || []).map((url, i) => ({
          uid: `img-${i}`,
          name: url.split("/").pop(),
          status: "done",
          url: `http://localhost:5000${url}`, // ← FIX INI
        }))
      );

      // SET FILE LAMA
      setFileList(
        (laporan.tanggapan.files || []).map((url, i) => ({
          uid: `file-${i}`,
          name: url.split("/").pop(),
          status: "done",
          url: `http://localhost:5000${url}`, // ← FIX INI
        }))
      );

      setEditorContent(laporan.tanggapan.content || "");
    }
  }, [visible, laporan]);

  const handleFinish = () => {
    onSubmit({
      laporanId: laporan.id,
      tanggapan: editorContent,
      files: fileList,
      images: imageList,
      isUpdate: laporan?.isUpdate || false,
    });
    form.resetFields();
    setFileList([]);
    setImageList([]);
  };

  return (
    <Modal
      open={visible}
      title={
        <div style={{ marginBottom: 10 }}>
          <Title level={4} style={{ margin: 0 }}>
            {laporan.status === "Sudah Diberikan Tanggapan"
              ? `Edit Tanggapan: ${laporan.title}`
              : `Tanggapi Laporan: ${laporan.title}`}
          </Title>
          <Text type="secondary">
            {laporan.user?.name} — {laporan.user?.email}
          </Text>
        </div>
      }
      onCancel={onClose}
      footer={null}
      width={750}
      centered
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        {/* SECTION: UPLOAD */}
        <Card size="small" bordered={true} style={{ marginBottom: 20 }}>
          <Title level={5}>Lampiran</Title>
          <Text type="secondary">
            Tambahkan file atau gambar untuk memperkuat tanggapan Anda.
          </Text>

          <Divider />

          <Row gutter={[16, 16]}>
            {/* Upload Gambar */}
            <Col span={12}>
              <Form.Item label={<strong>Lampiran Gambar</strong>}>
                <Upload
                  multiple
                  listType="picture-card"
                  fileList={imageList}
                  beforeUpload={() => false}
                  onChange={({ fileList }) => setImageList(fileList)}
                  onPreview={(file) => {
                    const src =
                      file.url || URL.createObjectURL(file.originFileObj);
                    const img = new Image();
                    img.src = src;
                    const w = window.open(src);
                    w.document.write(img.outerHTML);
                  }}
                >
                  {imageList.length < 5 && (
                    <div style={{ textAlign: "center", fontSize: 12 }}>
                      <FileImageOutlined style={{ fontSize: 22 }} />
                      <div>Tambah Gambar</div>
                    </div>
                  )}
                </Upload>
              </Form.Item>
            </Col>

            {/* Upload File */}
            <Col span={12}>
              <Form.Item label={<strong>Lampiran File</strong>}>
                <Upload
                  multiple
                  fileList={fileList}
                  beforeUpload={() => false}
                  onChange={({ fileList }) => setFileList(fileList)}
                >
                  <Button icon={<FileAddOutlined />}>Pilih File</Button>
                </Upload>
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* SECTION: EDITOR */}
        <Card size="small" bordered={true} style={{ marginBottom: 20 }}>
          <Form.Item label={<strong>Tanggapan</strong>} required>
            <TinyEditor value={editorContent} onChange={setEditorContent} />
          </Form.Item>
        </Card>

        {/* BUTTON SUBMIT */}
        <Form.Item>
          <Button type="primary" htmlType="submit" size="large" block>
            {laporan.status === "Sudah Diberikan Tanggapan"
              ? "Update Tanggapan"
              : "Kirim Tanggapan"}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}
