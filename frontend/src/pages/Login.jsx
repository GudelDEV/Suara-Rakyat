import { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { MailOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/Logo-Suara-Rakyat.png'; // pastikan logo ada di folder assets

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (values) => {
    setLoading(true);
    // Dummy login simulation
    setTimeout(() => {
      setLoading(false);
      if (values.email === 'user@example.com' && values.password === '123456') {
        message.success('Login berhasil!');
        navigate('/'); // redirect ke Home
      } else {
        message.error('Email atau password salah!');
      }
    }, 1000);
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

        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Masuk Akun</h2>
        <p className="text-center text-gray-500 mb-8">Masukkan email dan password untuk melanjutkan</p>

        <Form
          name="login"
          onFinish={handleLogin}
          layout="vertical"
          autoComplete="off"
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Masukkan email!' },
              { type: 'email', message: 'Email tidak valid!' },
            ]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="Email"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Masukkan password!' }]}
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
            Belum punya akun?{' '}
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
