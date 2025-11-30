import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./service/AuthContext.jsx";

import Home from "./pages/Home";
import MainLayout from "./components/Layouts/MainLayout";
import LaporanPage from "./pages/LaporanPage";
import DetailLaporan from "./pages/DetailLaporan";
import RiwayatLaporan from "./pages/RiwayatLaporan";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import LoginAdmin from "./pages/LoginAdmin";
import AdminLayout from "./components/admin/adminLayout";
import DashboardAdmin from "./pages/DashboardAdmin";
import LaporanMasuk from "./pages/LaporanMasuk";
import AdminTestimonialPage from "./pages/TestimonialPage.jsx";
function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="daftar-laporan" element={<LaporanPage />} />
          <Route path="detail-laporan/:id" element={<DetailLaporan />} />
          <Route path="riwayat-laporan" element={<RiwayatLaporan />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Routes admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<LoginAdmin />} />
          <Route path="dashboard" element={<DashboardAdmin />} />
          <Route path="laporan" element={<LaporanMasuk />} />
          <Route path="testimonial" element={<AdminTestimonialPage />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
