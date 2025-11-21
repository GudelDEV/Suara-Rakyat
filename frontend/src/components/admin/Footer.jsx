export default function Footer() {
  return (
    <footer className="bg-teal-600 text-white px-6 py-4 shadow-inner mt-auto">
      <div className="flex justify-between items-center text-sm">
        <span>&copy; {new Date().getFullYear()} Kejaksaan RI</span>
        <span>Versi 1.0.0</span>
      </div>
    </footer>
  );
}
