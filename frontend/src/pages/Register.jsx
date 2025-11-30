/* eslint-disable no-unused-vars */
import { useState } from "react";
import { Form, Input, Button, message } from "antd";
import {
  LockOutlined,
  UserOutlined,
  MailOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/Logo-Suara-Rakyat.png"; // pastikan logo ada
import toast from "react-hot-toast";
import axios from "axios";
export default function Register() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (values) => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/register", {
        name: values.name,
        email: values.email,
        username: values.username,
        password: values.password,
        alamat: values.alamat,
      });

      setLoading(false);
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/login");
      }
    } catch (err) {
      setLoading(false);
      toast.error(err.response?.data?.message || "Terjadi kesalahan server");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-xl relative">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src={logo}
            alt="Logo Kejaksaan"
            className="w-20 h-20 object-contain"
          />
        </div>

        <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
          Daftar Akun
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Isi data berikut untuk membuat akun warga.
        </p>

        <Form
          name="register"
          onFinish={handleRegister}
          layout="vertical"
          autoComplete="off"
        >
          <Form.Item
            label="Nama Lengkap"
            name="name"
            rules={[{ required: true, message: "Masukkan nama lengkap!" }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Nama Lengkap"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Masukkan email!" },
              { type: "email", message: "Format email tidak valid!" },
            ]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="Email"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: "Masukkan username!" }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Username"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Masukkan password!" }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Password"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item
            label="Konfirmasi Password"
            name="confirmPassword"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Konfirmasi password!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Password tidak sama!"));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Konfirmasi Password"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item
            label="Alamat Lengkap"
            name="alamat"
            rules={[{ required: true, message: "Masukkan alamat lengkap!" }]}
          >
            <Input.TextArea
              prefix={<HomeOutlined />}
              placeholder="Alamat Lengkap"
              rows={3}
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="w-full bg-teal-600 hover:bg-teal-700 rounded-lg"
            >
              Daftar
            </Button>
          </Form.Item>

          <p className="text-sm text-center text-gray-600 mt-4">
            Sudah punya akun?{" "}
            <Link
              to="/login"
              className="text-teal-600 hover:underline font-medium"
            >
              Masuk
            </Link>
          </p>
        </Form>
      </div>
    </div>
  );
}
