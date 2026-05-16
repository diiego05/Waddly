import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { GoogleLogin } from '@react-oauth/google';
import { login, loginWithGoogle, clearError } from '../redux/authSlice';
import AuthLayout from '../components/AuthLayout';
import { ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [googleWidth, setGoogleWidth] = useState(360);
  const googleWrapRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const googleConfigured = Boolean(
    import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim()
    && !import.meta.env.VITE_GOOGLE_CLIENT_ID.includes('your-client-id')
  );

  useEffect(() => {
    const updateWidth = () => {
      if (googleWrapRef.current) {
        setGoogleWidth(googleWrapRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) {
      const redirect = result.payload?.data?.redirect_path || result.payload?.data?.redirectPath || '/';
      navigate(redirect);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    if (!credentialResponse?.credential) {
      return;
    }
    dispatch(clearError());
    const result = await dispatch(loginWithGoogle({ id_token: credentialResponse.credential }));
    if (loginWithGoogle.fulfilled.match(result)) {
      const redirect = result.payload?.data?.redirect_path || result.payload?.data?.redirectPath || '/';
      navigate(redirect);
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
          <label className="form-label">Email</label>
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

        <div className="auth-divider">
          <span>HOẶC ĐĂNG NHẬP BẰNG</span>
        </div>

        <div className="social-btns social-btns--center" ref={googleWrapRef}>
          {googleConfigured ? (
            <div className="google-login-wrap">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => dispatch(clearError())}
                theme="outline"
                size="large"
                text="signin_with"
                shape="rectangular"
                width={googleWidth}
              />
            </div>
          ) : (
            <p style={{ fontSize: '13px', color: '#888', textAlign: 'center' }}>
              Thêm VITE_GOOGLE_CLIENT_ID vào file .env để bật đăng nhập Google.
            </p>
          )}
        </div>

        <p className="auth-footer">
          Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
