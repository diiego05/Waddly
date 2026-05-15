import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPassword, clearError, clearMessage } from '../redux/authSlice';
import AuthLayout from '../components/AuthLayout';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import { toast } from 'react-toastify';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, message } = useSelector((state) => state.auth);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
    if (message) {
      toast.success(message);
      dispatch(clearMessage()); // Clear message so it doesn't trigger again
      navigate('/verify-otp', { state: { email, type: 'forgot_password' } });
    }
  }, [error, message, dispatch, navigate, email]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      toast.warn("Vui lòng nhập email!");
      return;
    }
    dispatch(forgotPassword(email));
  };

  return (
    <AuthLayout 
      title="Quên mật khẩu?" 
      subtitle="Đừng lo lắng! Nhập email của bạn và chúng tôi sẽ gửi mã OTP để khôi phục."
      quote="Học vấn không có nghĩa là biết nhiều, mà là biết điều quan trọng nhất."
      author="Leo Tolstoy"
    >
      <form onSubmit={handleSubmit}>
        <div className="form-group" style={{ marginBottom: '32px' }}>
          <label className="form-label">Địa chỉ Email</label>
          <input 
            type="email" 
            className="form-input" 
            placeholder="Nhập email của bạn" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? 'Đang xử lý...' : 'Gửi mã khôi phục'} <ArrowRight size={18} />
        </button>
        
        <Link to="/login" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '14px', fontWeight: '600', marginTop: '24px' }}>
          <ChevronLeft size={18} /> Quay lại đăng nhập
        </Link>
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;
