import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../redux/authSlice';
import AuthLayout from '../components/AuthLayout';
import { ArrowRight, Mail, Lock } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) {
      navigate('/');
    }
  };

  return (
    <AuthLayout
      title="Đăng nhập WADDLY"
      subtitle="Chào mừng bạn quay trở lại. Hãy đăng nhập để tiếp tục trải nghiệm."
      quote="Sách là ngọn đèn sáng nhất trong đêm tối của tâm hồn."
      author="Ernest Hemingway"
    >
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email hoặc số điện thoại</label>
          <input
            type="text"
            className="form-input"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Mật khẩu</label>
          <input
            type="password"
            className="form-input"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input type="checkbox" /> Nhớ mật khẩu
          </label>
          <Link to="/forgot-password" style={{ color: 'var(--text-main)', fontWeight: 600 }}>Quên mật khẩu?</Link>
        </div>

        {error && <p style={{ color: 'var(--error-color)', fontSize: '14px', marginTop: '16px' }}>{error}</p>}

        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? 'Đang xử lý...' : 'Đăng nhập'} <ArrowRight size={18} />
        </button>

        <div className="divider" style={{ margin: '32px 0' }}>
          <span style={{ background: 'white', padding: '0 12px', fontSize: '12px', fontWeight: 600, color: '#999' }}>HOẶC ĐĂNG NHẬP BẰNG</span>
        </div>

        <div className="social-btns">
          <button type="button" className="social-btn">
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" width="20" alt="Google" /> Google
          </button>
          <button type="button" className="social-btn">
            <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" width="20" alt="Facebook" /> Facebook
          </button>
        </div>

        <p className="auth-footer">
          Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
