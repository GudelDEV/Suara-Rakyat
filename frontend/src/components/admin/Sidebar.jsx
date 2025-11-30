import {
  HomeIcon,
  ChatBubbleLeftRightIcon,
  ArrowRightOnRectangleIcon,
  SpeakerWaveIcon, // icon untuk testimonial
} from "@heroicons/react/24/outline";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "/src/assets/Logo-Suara-Rakyat.png"; // ganti path sesuai image/logo
import { Modal, Button } from "antd";
import axios from "axios";
export default function Sidebar({ activePage, setActivePage }) {
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const [newLaporanCount, setNewLaporanCount] = useState(0);
  const [newTestimonialCount, setNewTestimonialCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchCounts() {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/admin/sidebar-counts"
        ); // route backend
        setNewLaporanCount(res.data.newLaporanCount);
        setNewTestimonialCount(res.data.newTestimonialCount);
      } catch (err) {
        console.error(err);
      }
    }
    fetchCounts();
  }, []);

  const handleMenuClick = (key) => {
    setActivePage(key);
    if (key === "laporan") setNewLaporanCount(0);
    if (key === "testimonial") setNewTestimonialCount(0);
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: <HomeIcon className="w-5 h-5 mr-3" />,
      key: "dashboard",
      path: "/admin/dashboard",
    },
    {
      name: "Laporan Masuk",
      icon: <ChatBubbleLeftRightIcon className="w-5 h-5 mr-3" />,
      key: "laporan",
      path: "/admin/laporan",
      badge: newLaporanCount,
    },
    {
      name: "Testimonial",
      icon: <SpeakerWaveIcon className="w-5 h-5 mr-3" />,
      key: "testimonial",
      path: "/admin/testimonial",
      badge: newTestimonialCount,
    },
  ];

  const handleLogout = () => {
    // Proses logout (hapus token/session)
    localStorage.removeItem("token");
    navigate("/login"); // redirect ke halaman login
  };

  return (
    <div className="w-64 bg-teal-600 text-white flex flex-col shadow-lg h-screen">
      {/* Logo / Header */}
      <div className="flex flex-col items-center py-6 border-b border-teal-500">
        <img
          src={logo}
          alt="Logo Suara Rakyat"
          className="w-20 h-20 object-contain mb-2 rounded-full border-2 border-white"
        />
        <h2 className="text-2xl font-bold text-center">Admin Suara Rakyat</h2>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-6">
        <ul>
          {menuItems.map((item) => (
            <li key={item.key}>
              <Link
                to={item.path}
                className={`flex items-center justify-between w-full px-6 py-3 my-1 rounded-lg transition-colors duration-200 ${
                  activePage === item.key
                    ? "bg-teal-800 shadow-md"
                    : "hover:bg-teal-500"
                }`}
                onClick={() => handleMenuClick(item.key)} // reset badge saat klik
              >
                <span className="flex items-center gap-3">
                  {item.icon} {item.name}
                </span>
                {item.badge > 0 && (
                  <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-6 border-t border-teal-500">
        <button
          onClick={() => setLogoutModalVisible(true)}
          className="flex items-center justify-center w-full px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition-colors duration-200"
        >
          <ArrowRightOnRectangleIcon className="w-6 h-6 mr-2" /> Logout
        </button>
      </div>

      {/* Modal Konfirmasi Logout */}
      <Modal
        open={logoutModalVisible} // ganti visible -> open
        onCancel={() => setLogoutModalVisible(false)}
        footer={[
          <Button key="cancel" onClick={() => setLogoutModalVisible(false)}>
            Batal
          </Button>,
          <Button key="logout" type="primary" danger onClick={handleLogout}>
            Logout
          </Button>,
        ]}
        title="Konfirmasi Logout"
      >
        <p>Apakah kamu yakin ingin logout dari aplikasi?</p>
      </Modal>
    </div>
  );
}
