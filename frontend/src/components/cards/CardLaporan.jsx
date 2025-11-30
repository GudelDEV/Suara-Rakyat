import { Card, Avatar, Tag } from "antd";
import { Link } from "react-router-dom";
import {
  ChatBubbleLeftRightIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import dayjs from "dayjs";

// Warna badge berdasarkan status
const statusColors = {
  Pending: "orange",
  "Sudah direspons": "green",
  "Belum direspons": "red",
  Diupdate: "blue",
};

// Helper: cek apakah tanggal laporan kurang dari sebulan
const isNew = (tanggal) => {
  const reportDate = dayjs(tanggal, "DD MMMM YYYY");
  return dayjs().diff(reportDate, "month") < 1;
};

function CardLaporan({ item }) {
  const badgeColor = statusColors[item.status] || "gray"; // Warna status
  const showNewBadge = isNew(item.tanggal);

  return (
    <div className="h-[380px]">
      <Card
        className="
          w-full h-full rounded-2xl overflow-hidden border border-gray-200 
          shadow-md hover:shadow-2xl transition-all duration-300 bg-white 
          hover:-translate-y-1 flex flex-col relative
        "
        bodyStyle={{ padding: 0 }}
      >
        {/* BADGE NEW */}
        {showNewBadge && (
          <Tag
            color="green"
            className="absolute top-3 left-3 z-10 text-xs font-semibold px-3 py-1 rounded-full shadow-md"
          >
            NEW
          </Tag>
        )}

        {/* IMAGE */}
        <div className="h-[150px] w-full overflow-hidden">
          <img
            src={item.image}
            alt={item.judul}
            className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
          />
        </div>

        {/* CONTENT */}
        <div className="px-4 py-3 flex flex-col flex-grow justify-between">
          {/* Header */}
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-3">
              <Avatar
                size="large"
                className="border bg-gray-200"
                icon={<UserCircleIcon className="w-7 h-7 text-gray-600" />}
              />
              <div>
                <p className="font-semibold text-gray-900 text-base leading-tight">
                  {item.nama}
                </p>
                <p className="text-xs text-gray-500">{item.tanggal}</p>
              </div>
            </div>
            {/* BADGE STATUS */}
            {item.status && (
              <Tag
                color={badgeColor}
                className="absolute top-3 left-3 z-10 text-xs font-semibold px-3 py-1 rounded-full shadow-md"
              >
                {item.status}
              </Tag>
            )}
          </div>

          {/* TITLE */}
          <h2 className="text-[16px] font-bold text-gray-900 mt-1 line-clamp-1 leading-tight">
            {item.judul}
          </h2>

          {/* ALAMAT */}
          <p className="text-gray-500 text-xs mt-1 line-clamp-1 italic">
            📍 {item.alamat}
          </p>

          {/* ISI */}
          <p className="text-gray-700 text-sm mt-2 line-clamp-2 leading-snug">
            {item.isi}
          </p>

          <div className="flex-grow"></div>

          {/* FOOTER */}
          <div className="border-t mt-3"></div>

          <div className="py-3 flex justify-between items-center">
            <Link
              to={`/detail-laporan/${item.id}`}
              className="text-teal-600 font-semibold text-sm hover:underline"
            >
              Baca Selengkapnya →
            </Link>

            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <ChatBubbleLeftRightIcon className="w-5 h-5" />
              {item.komentar} komentar
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default CardLaporan;
