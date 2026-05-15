import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { register, clearError } from '../redux/authSlice';
import AuthLayout from '../components/AuthLayout';
import { ArrowRight } from 'lucide-react';
import { toast } from 'react-toastify';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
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
      navigate('/verify-otp', { state: { email: formData.email, type: 'register' } });
    }
  }, [error, message, dispatch, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.warn('Mật khẩu xác nhận không khớp!');
      return;
    }
    // Send fields in snake_case to match backend SNAKE_CASE strategy
    const { fullName, email, password } = formData;
    dispatch(register({ full_name: fullName, email, password }));
  };

  return (
    <AuthLayout 
      title="Tham gia WADDLY" 
      subtitle="Bắt đầu hành trình khám phá kho tàng tri thức vô tận của chúng tôi."
      quote="Một cuốn sách hay là một người bạn tuyệt vời nhất."
      author="Charles Kingsley"
    >
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Họ và tên</label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="Nguyễn Văn A" 
            value={formData.fullName}
            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email</label>
          <input 
            type="email" 
            className="form-input" 
            placeholder="example@gmail.com" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Mật khẩu (Ít nhất 6 ký tự)</label>
          <input 
            type="password" 
            className="form-input" 
            placeholder="••••••••" 
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Xác nhận mật khẩu</label>
          <input 
            type="password" 
            className="form-input" 
            placeholder="••••••••" 
            value={formData.confirmPassword}
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            required
          />
        </div>
        
        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? 'Đang đăng ký...' : 'Đăng ký tài khoản'} <ArrowRight size={18} />
        </button>
        
        <p className="auth-footer">
          Đã có tài khoản? <Link to="/login">Đăng nhập ngay</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;
