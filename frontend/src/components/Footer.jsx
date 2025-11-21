export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 pt-10 pb-6 mt-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* 1. Brand */}
        <div>
          <h2 className="text-xl font-bold text-white">
            Suara<span className="text-teal-400">Rakyat</span>
          </h2>
          <p className="text-sm mt-3">Platform pengaduan masyarakat yang transparan, cepat, dan responsif.</p>
        </div>

        {/* 2. Navigation */}
        <div>
          <h3 className="font-semibold text-white mb-3">Navigasi</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="/"
                className="hover:text-white"
              >
                Beranda
              </a>
            </li>
            <li>
              <a
                href="/lapor"
                className="hover:text-white"
              >
                Lapor
              </a>
            </li>
            <li>
              <a
                href="/login"
                className="hover:text-white"
              >
                Admin
              </a>
            </li>
          </ul>
        </div>

        {/* 3. Informasi */}
        <div>
          <h3 className="font-semibold text-white mb-3">Informasi</h3>
          <ul className="space-y-2 text-sm">
            <li>Tentang Aplikasi</li>
            <li>Syarat & Ketentuan</li>
            <li>Kebijakan Privasi</li>
          </ul>
        </div>

        {/* 4. Social Media */}
        <div>
          <h3 className="font-semibold text-white mb-3">Ikuti Kami</h3>
          <div className="flex gap-4 text-xl">
            <a
              href="#"
              className="hover:text-teal-300"
            >
              🐦
            </a>
            <a
              href="#"
              className="hover:text-teal-300"
            >
              📘
            </a>
            <a
              href="#"
              className="hover:text-teal-300"
            >
              📷
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-sm text-gray-500 mt-10 border-t border-white/5 pt-4">
        © {new Date().getFullYear()} Suara Rakyat. Semua hak dilindungi.
      </div>
    </footer>
  );
}
