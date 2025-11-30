import { useState } from "react";
import { Avatar, Button, Input, Modal } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

const { TextArea } = Input;

export default function DetailAddComment({ onSubmit }) {
  const [value, setValue] = useState("");
  const [openModal, setOpenModal] = useState(false);

  const submit = () => {
    const user = localStorage.getItem("user");

    // ❌ Belum login
    if (!user) {
      setOpenModal(true);
      return;
    }

    // ❌ Komentar kosong
    if (!value.trim()) return;

    // ✔ Kirim komentar
    onSubmit(value);
    setValue("");
  };

  return (
    <>
      <div className="flex gap-3 mt-4">
        <Avatar icon={<UserOutlined />} size={40} />

        <div className="flex-1">
          <TextArea
            rows={3}
            placeholder="Tulis komentar..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />

          <Button type="primary" className="mt-3" onClick={submit}>
            Kirim Komentar
          </Button>
        </div>
      </div>

      {/* 🔥 MODAL LOGIN */}
      <Modal
        title="Anda Belum Login"
        open={openModal}
        onCancel={() => setOpenModal(false)}
        footer={[
          <Button
            key="cancel"
            onClick={() => setOpenModal(false)}
            className="me-2"
          >
            Batal
          </Button>,
          <Link key="login" to="/login">
            <Button type="primary">Pergi ke Login</Button>
          </Link>,
        ]}
      >
        <p className="text-gray-700">
          Untuk mengirim komentar, Anda harus login terlebih dahulu.
        </p>
      </Modal>
    </>
  );
}
