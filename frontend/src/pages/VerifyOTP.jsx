import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import AuthLayout from '../components/AuthLayout';
import { ArrowRight, ShieldCheck, Timer, ChevronLeft } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';

const VerifyOTP = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes
  const [loading, setLoading] = useState(false);
  
  const { tempEmail } = useSelector(state => state.auth);
  const email = location.state?.email || tempEmail || "";
  const type = location.state?.type || (tempEmail ? "forgot_password" : "register");
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

  useEffect(() => {
    if (!email) {
      toast.error("Thiếu thông tin Email!");
      navigate('/login');
    }
  }, [email, navigate]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);
    
    // Auto focus next
    if (element.value && element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && e.target.previousSibling) {
      e.target.previousSibling.focus();
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) {
      toast.warn("Vui lòng nhập đủ 6 chữ số!");
      return;
    }

    setLoading(true);
    try {
      const endpoint = type === 'register' ? '/api/v1/auth/verify-register' : '/api/v1/auth/verify-forgot-password';
      const response = await axios.post(`${API_URL}${endpoint}`, {
        email,
        code
      });
      
      if (response.data.code === 200) {
        toast.success(response.data.data?.message || "Xác thực thành công!");
        if (type === 'register') {
          navigate('/login');
        } else {
          navigate('/reset-password', { state: { email } });
        }
      } else {
        toast.error(response.data.message || "Mã OTP không đúng!");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Xác thực thất bại!");
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <AuthLayout 
      title="Xác thực OTP" 
      subtitle={`Vui lòng nhập mã 6 chữ số đã được gửi tới email ${email}`}
      quote="Sự kiên nhẫn là chìa khóa của mọi sự thành công."
      author="Bill Gates"
    >
      <form onSubmit={handleVerify}>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', margin: '40px 0' }}>
          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              style={{
                width: '50px',
                height: '60px',
                textAlign: 'center',
                fontSize: '24px',
                fontWeight: '700',
                border: '2px solid #eee',
                borderRadius: '8px',
                outline: 'none',
                transition: 'all 0.3s'
              }}
              className="otp-input"
              value={data}
              onChange={e => handleChange(e.target, index)}
              onKeyDown={e => handleKeyDown(e, index)}
              onFocus={e => e.target.select()}
            />
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: timeLeft < 30 ? '#ef4444' : '#666', marginBottom: '32px' }}>
          <Timer size={18} />
          <span style={{ fontSize: '14px', fontWeight: 600 }}>Hiệu lực còn: {formatTime(timeLeft)}</span>
        </div>
        
        <button type="submit" className="auth-btn" disabled={loading || timeLeft <= 0}>
          {loading ? 'Đang xác thực...' : 'Xác nhận OTP'} <ShieldCheck size={18} />
        </button>

        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <p style={{ fontSize: '14px', color: '#666' }}>
            Không nhận được mã? <button type="button" style={{ background: 'none', border: 'none', color: 'var(--primary-color)', fontWeight: 700, cursor: 'pointer' }}>Gửi lại mã</button>
          </p>
        </div>
        
        <Link to="/login" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#999', fontSize: '14px', fontWeight: '600', marginTop: '24px', textDecoration: 'none' }}>
          <ChevronLeft size={18} /> Quay lại đăng nhập
        </Link>
      </form>
      
      <style>{`
        .otp-input:focus {
          border-color: var(--primary-color) !important;
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
        }
      `}</style>
    </AuthLayout>
  );
};

export default VerifyOTP;
