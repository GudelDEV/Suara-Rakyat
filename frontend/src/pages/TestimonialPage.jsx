import { useState, useEffect } from "react";
import { Card, Button, Select, Modal, Rate, Avatar, message } from "antd";
import { CheckIcon, TrashIcon } from "@heroicons/react/24/outline";
import axios from "axios";

export default function AdminTestimonialPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");
  const [loading, setLoading] = useState(false);

  // state untuk modal konfirmasi hapus
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const fetchTestimonials = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5000/api/testimonials${
          filterStatus !== "All" ? `?status=${filterStatus}` : ""
        }`
      );
      if (res.data.success) setTestimonials(res.data.data);
    } catch (err) {
      console.error(err);
      message.error("Gagal mengambil testimonial");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, [filterStatus]);

  const handleApprove = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/api/testimonials/${id}/approve`);
      message.success("Testimonial berhasil di-approve");
      fetchTestimonials(); // refresh data
    } catch (err) {
      console.error(err);
      message.error("Gagal approve testimonial");
    }
  };

  // fungsi untuk buka modal hapus
  const showDeleteModal = (id) => {
    setDeleteTargetId(id);
    setDeleteModalVisible(true);
  };

  // fungsi konfirmasi hapus
  const confirmDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/api/testimonials/${deleteTargetId}`
      );
      message.success("Testimonial berhasil dihapus");
      fetchTestimonials();
    } catch (err) {
      console.error(err);
      message.error("Gagal menghapus testimonial");
    } finally {
      setDeleteModalVisible(false);
      setDeleteTargetId(null);
    }
  };

  return (
    <div className="px-4 py-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold">Kelola Testimonial</h1>
        <div className="flex gap-2">
          <Select
            value={filterStatus}
            onChange={setFilterStatus}
            options={[
              { label: "Semua", value: "All" },
              { label: "Pending", value: "Pending" },
              { label: "Approved", value: "Approved" },
            ]}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <Card
            key={t.id}
            className="rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
            bordered={false}
            title={
              <div className="flex items-center gap-3">
                <Avatar>{t.name[0]}</Avatar>
                <div>
                  <p className="font-semibold m-0">{t.name}</p>
                  <Rate disabled defaultValue={t.rating} />
                </div>
              </div>
            }
            extra={
              <span
                className={`text-sm font-semibold ${
                  t.status === "Approved"
                    ? "text-green-600"
                    : t.status === "Pending"
                    ? "text-yellow-600"
                    : "text-gray-500"
                }`}
              >
                {t.status.toUpperCase()}
              </span>
            }
          >
            <p className="italic mb-4">"{t.content}"</p>
            <div className="flex justify-between">
              <Button
                type="primary"
                icon={<CheckIcon className="w-5 h-5" />}
                disabled={t.status === "Approved"}
                onClick={() => handleApprove(t.id)}
              >
                Approve
              </Button>
              <Button
                type="danger"
                icon={<TrashIcon className="w-5 h-5" />}
                onClick={() => showDeleteModal(t.id)}
              >
                Hapus
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Modal konfirmasi hapus */}
      <Modal
        title="Konfirmasi Hapus"
        open={deleteModalVisible}
        onOk={confirmDelete}
        onCancel={() => setDeleteModalVisible(false)}
        okText="Hapus"
        okType="danger"
        cancelText="Batal"
      >
        <p>Apakah Anda yakin ingin menghapus testimonial ini?</p>
      </Modal>
    </div>
  );
}
