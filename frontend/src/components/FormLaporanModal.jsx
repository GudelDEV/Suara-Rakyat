import { Modal, Input, Select, Upload, Form } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const { TextArea } = Input;

export default function FormLaporanModal({ open, onClose, onSubmit }) {
  const [form] = Form.useForm();

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        onSubmit(values);
        form.resetFields();
      })
      .catch(() => {});
  };

  return (
    <Modal
      title="Buat Laporan Baru"
      open={open}
      onCancel={onClose}
      onOk={handleOk}
      okText="Kirim"
      cancelText="Batal"
    >
      <Form
        layout="vertical"
        form={form}
        className="mt-2"
      >
        <Form.Item
          label="Judul Laporan"
          name="judul"
          rules={[{ required: true, message: 'Judul harus diisi!' }]}
        >
          <Input placeholder="Contoh: Jalan rusak parah di blok C" />
        </Form.Item>

        <Form.Item
          label="Kategori Laporan"
          name="kategori"
          rules={[{ required: true, message: 'Kategori harus dipilih!' }]}
        >
          <Select
            placeholder="Pilih kategori"
            options={[
              { value: 'infrastruktur', label: 'Infrastruktur' },
              { value: 'keamanan', label: 'Keamanan' },
              { value: 'kesehatan', label: 'Kesehatan' },
              { value: 'lingkungan', label: 'Lingkungan' },
              { value: 'administrasi', label: 'Administrasi' },
              { value: 'lainnya', label: 'Lainnya' },
            ]}
          />
        </Form.Item>

        <Form.Item
          label="Lokasi Kejadian"
          name="lokasi"
          rules={[{ required: true, message: 'Lokasi harus diisi!' }]}
        >
          <Input placeholder="Contoh: Jl. Melati No. 12, RT 03, RW 05" />
        </Form.Item>

        <Form.Item
          label="Isi Laporan"
          name="isi"
          rules={[{ required: true, message: 'Isi laporan tidak boleh kosong!' }]}
        >
          <TextArea
            rows={4}
            placeholder="Tuliskan kronologi atau detail kejadian di sini..."
          />
        </Form.Item>

        <Form.Item
          label="Upload Gambar (opsional)"
          name="gambar"
        >
          <Upload
            listType="picture-card"
            multiple
            beforeUpload={() => false} // agar tidak otomatis upload
          >
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>Upload</div>
            </div>
          </Upload>
        </Form.Item>
      </Form>
    </Modal>
  );
}
