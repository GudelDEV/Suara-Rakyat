/* eslint-disable react-hooks/rules-of-hooks */
import { Modal, Form, Button, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useState } from 'react';
import TinyEditor from './TinyEditor';

export default function TanggapanModal({ visible, laporan, onClose, onSubmit }) {
  if (!laporan) return null;

  const [form] = Form.useForm();
  const [editorContent, setEditorContent] = useState(laporan?.tanggapan || '');
  const [fileList, setFileList] = useState([]);
  const [imageList, setImageList] = useState([]);

  const handleFinish = () => {
    onSubmit({
      laporanId: laporan.id,
      tanggapan: editorContent,
      files: fileList,
      images: imageList,
    });
    form.resetFields();
    setFileList([]);
    setImageList([]);
  };

  return (
    <Modal
      visible={visible}
      title={
        laporan.status === 'Sudah Diberikan Tanggapan'
          ? `Edit Tanggapan: ${laporan.judul}`
          : `Tanggapi Laporan: ${laporan.judul}`
      }
      onCancel={onClose}
      footer={null}
      width={700}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
      >
        {/* Upload Images dengan preview */}
        <Form.Item label="Lampiran Gambar">
          <Upload
            multiple
            listType="picture-card"
            fileList={imageList}
            onChange={({ fileList }) => setImageList(fileList)}
            beforeUpload={() => false} // agar file tidak auto-upload
            onPreview={(file) => {
              // Buat modal preview sendiri
              const src = file.url || URL.createObjectURL(file.originFileObj);
              const imageWindow = window.open(src);
              imageWindow.document.write(`<img src="${src}" style="width:100%">`);
            }}
          >
            {imageList.length < 5 && <UploadOutlined />}
          </Upload>
        </Form.Item>

        {/* Upload Files */}
        <Form.Item label="Lampiran File">
          <Upload
            multiple
            fileList={fileList}
            onChange={({ fileList }) => setFileList(fileList)}
            beforeUpload={() => false} // agar file tidak auto-upload
          >
            <Button icon={<UploadOutlined />}>Pilih File</Button>
          </Upload>
        </Form.Item>

        {/* TinyMCE Editor */}
        <Form.Item label="Tanggapan">
          <TinyEditor
            value={editorContent}
            onChange={setEditorContent}
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
          >
            {laporan.status === 'Sudah Diberikan Tanggapan' ? 'Update Tanggapan' : 'Kirim Tanggapan'}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}
