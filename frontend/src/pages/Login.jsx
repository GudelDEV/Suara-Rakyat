import { useState, useContext } from "react";
import { Form, Input, Button, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/Logo-Suara-Rakyat.png";
import axios from "axios";
import toast from "react-hot-toast";
import { AuthContext } from "../service/AuthContext.jsx";
export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);
  const handleLogin = async (values) => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        username: values.username, // bisa username atau email
        password: values.password,
      });

      setLoading(false);

      const { success, user, token } = response.data;

      if (!success) {
        toast.error("Login gagal!");
        return;
      }

      // Simpan token & info user
      localStorage.setItem("token", token);
      localStorage.setItem("user", user.name);
      localStorage.setItem("userId", user.id);

      // Redirect berdasarkan role
      if (user.role === "ADMIN") {
        toast.success("Login sebagai Admin berhasil!");
        navigate("/admin/dashboard");
      } else if (user.role === "USER") {
        toast.success("Selamat datang, " + user.name + "!");
        login({ name: user.name, id: user.id, token });
        navigate("/");
      } else {
        toast.error("Role user tidak dikenal!");
      }
    } catch (error) {
      setLoading(false);
      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Terjadi kesalahan server!");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-xl relative">
        <div className="flex justify-center mb-6">
          <img
            src={logo}
            alt="Logo Kejaksaan"
            className="w-20 h-20 object-contain"
          />
        </div>

        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Masuk Akun
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Masukkan username atau email dan password untuk melanjutkan
        </p>

        <Form
          name="login"
          onFinish={handleLogin}
          layout="vertical"
          autoComplete="off"
        >
          <Form.Item
            label="Username / Email"
            name="username"
            rules={[
              { required: true, message: "Masukkan username atau email!" },
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Username atau Email"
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

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="w-full bg-teal-600 hover:bg-teal-700 rounded-lg"
            >
              Masuk
            </Button>
          </Form.Item>

          <p className="text-sm text-center mt-4 text-gray-600">
            Belum punya akun?{" "}
            <Link
              to="/register"
              className="text-teal-600 hover:underline font-medium"
            >
              Daftar Sekarang
            </Link>
          </p>
        </Form>
      </div>
    </div>
  );
}
