import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Modal } from "antd";
import { AuthContext } from "../service/AuthContext.jsx";
import {
  HomeIcon,
  MegaphoneIcon,
  ClockIcon,
  ArrowRightOnRectangleIcon,
  ArrowLeftOnRectangleIcon,
} from "@heroicons/react/24/outline";

export default function Navbar() {
  const location = useLocation();
  const path = location.pathname;
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const menus = [
    { name: "Beranda", path: "/", icon: <HomeIcon className="w-6 h-6" /> },
    {
      name: "Laporan",
      path: "/daftar-laporan",
      icon: <MegaphoneIcon className="w-6 h-6" />,
    },
    {
      name: "Riwayat",
      path: "/riwayat-laporan",
      icon: <ClockIcon className="w-6 h-6" />,
    },
    user
      ? {
          name: "Logout",
          path: "/logout",
          icon: <ArrowLeftOnRectangleIcon className="w-6 h-6" />,
          action: () => setShowLogoutModal(true),
        }
      : {
          name: "Login/Register",
          path: "/login",
          icon: <ArrowRightOnRectangleIcon className="w-6 h-6" />,
        },
  ];

  const handleLogout = () => {
    logout();
    setShowLogoutModal(false);
    navigate("/login");
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:flex bg-black text-white px-6 py-4 justify-between items-center shadow">
        <h1 className="text-xl font-bold">
          Suara<span className="text-teal-400">Rakyat</span>
        </h1>
        <div className="flex gap-6 text-sm">
          {menus.map((item) =>
            item.action ? (
              <button
                key={item.name}
                onClick={item.action}
                className="hover:text-gray-300"
              >
                {item.name}
              </button>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className={`hover:text-gray-300 ${
                  path === item.path ? "text-teal-300 font-semibold" : ""
                }`}
              >
                {item.name}
              </Link>
            )
          )}
        </div>
      </nav>

      {/* Mobile Bottom Bar */}
      <nav className="md:hidden fixed z-50 bottom-0 left-0 right-0 bg-black text-white py-2 shadow-inner">
        <div className="flex justify-around items-center">
          {menus.map((item) =>
            item.action ? (
              <button
                key={item.name}
                onClick={item.action}
                className="flex flex-col items-center gap-1 text-xs"
              >
                {item.icon}
                {item.name}
              </button>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 text-xs ${
                  path === item.path ? "text-teal-300" : "text-gray-300"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            )
          )}
        </div>
      </nav>

      {/* Modal Logout */}
      <Modal
        title="Konfirmasi Logout"
        open={showLogoutModal}
        onOk={handleLogout}
        onCancel={() => setShowLogoutModal(false)}
        okText="Ya"
        cancelText="Tidak"
      >
        <p>Apakah Anda yakin ingin logout?</p>
      </Modal>
    </>
  );
}
