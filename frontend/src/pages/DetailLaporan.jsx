/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { Row, Col } from "antd";

import DetailHeader from "../components/detail/DetailHeader";
import DetailLaporanCard from "../components/detail/DetailLaporanCard.jsx";
import DetailResponseCard from "../components/detail/DetailResponses.jsx";
import DetailComments from "../components/detail/DetailComments";
import DetailAddComment from "../components/detail/DetailAddComment";
import axios from "axios";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";

export default function DetailLaporan() {
  const { id } = useParams();

  const [laporan, setLaporn] = useState();
  const [response, setResponse] = useState();
  const [comments, setComments] = useState([]);

  // ===========================
  // FETCH DETAIL LAPORAN
  // ===========================
  const fetchDetail = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/laporan/detail-laporan/${id}`
      );

      if (res.data.success) {
        setLaporn(res.data.data);
        setResponse(res.data.data.tanggapan);
      } else {
        toast.error("Gagal mengambil data laporan");
      }
    } catch (error) {
      console.log(error);
      toast.error("Server error");
    }
  };

  // ===========================
  // FETCH KOMENTAR
  // ===========================
  const fetchCommentByIdLaporan = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/komentar/by-laporan/${id}`
      );

      if (res.data.success) {
        const mapped = res.data.data.map((k) => ({
          userName: k.user?.name,
          text: k.content,
          tanggal: k.createdAt,
        }));

        setComments(mapped);
      }
    } catch (error) {
      console.log(error);
      toast.error("Gagal mengambil komentar");
    }
  };

  // ===========================
  // USE EFFECT (RAPIH)
  // ===========================
  useEffect(() => {
    fetchDetail();
    fetchCommentByIdLaporan();
  }, [id]);

  // ===========================
  // ADD KOMENTAR
  // ===========================
  const addComment = async (text) => {
    try {
      const userId = localStorage.getItem("userId");

      const res = await axios.post("http://localhost:5000/api/komentar/add", {
        laporanId: id,
        content: text,
        userId: userId,
      });

      if (res.data.success) {
        setComments((prev) => [
          {
            userName: res.data.data.user.name,
            tanggal: res.data.data.createdAt,
            text: res.data.data.content,
          },
          ...prev,
        ]);
      }
    } catch (error) {
      console.log(error);
      toast.error("Gagal menambahkan komentar!");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      {/* HEADER */}
      <DetailHeader laporan={laporan} />

      {/* GRID LAPORAN + TANGGAPAN */}
      <Row gutter={[24, 24]} align="stretch">
        <Col xs={24} lg={12}>
          <DetailLaporanCard laporan={laporan} />
        </Col>

        <Col xs={24} lg={12}>
          <DetailResponseCard responses={response} />
        </Col>
      </Row>

      {/* KOMENTAR */}
      <DetailComments comments={comments} />

      {/* INPUT KOMENTAR */}
      <DetailAddComment onSubmit={addComment} />
    </div>
  );
}
