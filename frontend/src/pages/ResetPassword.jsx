import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { resetPassword, clearError, clearMessage } from '../redux/authSlice';
import AuthLayout from '../components/AuthLayout';
import { ArrowRight } from 'lucide-react';
import { toast } from 'react-toastify';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, message, tempEmail } = useSelector((state) => state.auth);
  
  const email = location.state?.email || tempEmail;

  useEffect(() => {
    if (!email) {
      toast.error("Phiên làm việc hết hạn. Vui lòng thử lại!");
      navigate('/forgot-password');
    }
  }, [email, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
    if (message) {
      toast.success(message);
      dispatch(clearMessage());
      navigate('/login');
    }
  }, [error, message, dispatch, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.warn("Mật khẩu phải từ 6 ký tự trở lên!");
      return;
    }
    if (password !== confirmPassword) {
      toast.warn("Mật khẩu xác nhận không khớp!");
      return;
    }
    dispatch(resetPassword({ email, newPassword: password }));
  };

  return (
    <AuthLayout 
      title="Đặt lại mật khẩu" 
      subtitle="Vui lòng nhập mật khẩu mới cho tài khoản của bạn."
      quote="Tri thức là sức mạnh."
      author="Francis Bacon"
    >
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Mật khẩu mới</label>
          <input 
            type="password" 
            className="form-input" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Xác nhận mật khẩu</label>
          <input 
            type="password" 
            className="form-input" 
            placeholder="••••••••" 
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        
        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'} <ArrowRight size={18} />
        </button>
        
        <p className="auth-footer">
          Nhớ ra mật khẩu? <Link to="/login">Đăng nhập ngay</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;
