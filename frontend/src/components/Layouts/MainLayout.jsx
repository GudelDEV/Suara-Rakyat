import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar';
import Footer from '../Footer';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Navbar atas + bottom bar mobile */}
      <Navbar />

      {/* Content utama */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-6 pb-20 md:pb-10">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
