import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MainLayout from './components/Layouts/MainLayout';
import LaporanPage from './pages/LaporanPage';
import DetailLaporan from './pages/DetailLaporan';
import RiwayatLaporan from './pages/RiwayatLaporan';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import LoginAdmin from './pages/LoginAdmin';
import AdminLayout from './components/admin/adminLayout';
import DashboardAdmin from './pages/DashboardAdmin';
import LaporanMasuk from './pages/LaporanMasuk';
function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<MainLayout />}
        >
          <Route
            index
            element={<Home />}
          />
          <Route
            path="daftar-laporan"
            element={<LaporanPage />}
          />
          <Route
            path="detail-laporan"
            element={<DetailLaporan />}
          />
          <Route
            path="riwayat-laporan"
            element={<RiwayatLaporan />}
          />
          <Route
            path="login"
            element={<Login />}
          />
          <Route
            path="register"
            element={<Register />}
          />
        </Route>
        {/* Routes admin */}
        <Route
          path="/admin"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<LoginAdmin />}
          />
          <Route
            path="dashboard"
            element={<DashboardAdmin />}
          />
          <Route
            path="laporan"
            element={<LaporanMasuk />}
          />
        </Route>
        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </>
  );
}

export default App;
