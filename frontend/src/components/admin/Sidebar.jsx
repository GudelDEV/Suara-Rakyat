import {
  HomeIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import logo from '/src/assets/Logo-Suara-Rakyat.png'; // ganti path sesuai image/logo
import { Modal, Button } from 'antd';

export default function Sidebar({ activePage, setActivePage }) {
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const navigate = useNavigate();
  const menuItems = [
    { name: 'Dashboard', icon: <HomeIcon className="w-5 h-5 mr-3" />, key: 'dashboard', path: '/admin/dashboard' },
    {
      name: 'Laporan Masuk',
      icon: <ChatBubbleLeftRightIcon className="w-5 h-5 mr-3" />,
      key: 'laporan',
      path: '/admin/laporan',
    },
    {
      name: 'Tanggapan',
      icon: <CheckCircleIcon className="w-5 h-5 mr-3" />,
      key: 'tanggapan',
      path: '/admin/tanggapan',
    },
  ];

  const handleLogout = () => {
    // Lakukan proses logout di sini, misal hapus token atau session
    navigate('/'); // redirect ke halaman login
  };

  return (
    <div className="w-64 bg-teal-700 text-white flex flex-col shadow-lg">
      {/* Logo / Image */}
      <div className="flex flex-col items-center py-6 border-b border-teal-600">
        <img
          src={logo}
          alt="Logo Kejaksaan"
          className="w-20 h-20 object-contain mb-2 rounded-full border-2 border-white"
        />
        <h2 className="text-2xl font-bold text-center">Admin Kejaksaan</h2>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-6">
        <ul>
          {menuItems.map((item) => (
            <li key={item.key}>
              <Link
                to={item.path}
                className={`flex items-center w-full px-6 py-3 my-1 rounded-lg transition-colors duration-200 ${
                  activePage === item.key ? 'bg-teal-800 shadow-md' : 'hover:bg-teal-600'
                }`}
                onClick={() => setActivePage(item.key)}
              >
                {item.icon} {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-6 border-t border-teal-600">
        <button
          onClick={() => setLogoutModalVisible(true)}
          className="flex items-center w-full px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors duration-200"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5 mr-2" /> Logout
        </button>
      </div>
      {/* Modal Konfirmasi Logout */}
      <Modal
        visible={logoutModalVisible}
        onCancel={() => setLogoutModalVisible(false)}
        footer={[
          <Button
            key="cancel"
            onClick={() => setLogoutModalVisible(false)}
          >
            Batal
          </Button>,
          <Button
            key="logout"
            type="primary"
            danger
            onClick={handleLogout}
          >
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
