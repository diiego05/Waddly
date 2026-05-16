import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { 
  User, Package, MapPin, Heart, LogOut, 
  ChevronRight, Star, CreditCard, Camera,
  Mail, Phone, Calendar, Loader2
} from 'lucide-react';
import { logout, updateProfile, updateAvatar, clearError, clearMessage } from '../redux/authSlice';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, loading, error, message } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: user?.full_name || '',
    phone: user?.phone || '',
    dateOfBirth: user?.date_of_birth || '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.full_name || '',
        phone: user.phone || '',
        dateOfBirth: user.date_of_birth || '',
      });
    }
  }, [user]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
    if (message) {
      toast.success(message);
      dispatch(clearMessage());
    }
  }, [error, message, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateProfile({
      full_name: formData.fullName,
      phone: formData.phone,
      date_of_birth: formData.dateOfBirth
    }));
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('Ảnh phải nhỏ hơn 2MB');
        return;
      }
      dispatch(updateAvatar(file));
    }
  };

  const stats = [
    { icon: <Package size={22} />, count: '08', label: 'ĐƠN HÀNG HIỆN TẠI' },
    { icon: <Star size={22} />, count: '1.250', label: 'ĐIỂM TÍCH LŨY' },
    { icon: <CreditCard size={22} />, count: '03', label: 'VOUCHER KHẢ DỤNG' },
  ];

  if (!user) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
        <div style={{ textAlign: 'center' }}>
          <Loader2 className="animate-spin" size={40} color="var(--primary-color)" style={{ margin: '0 auto 20px' }} />
          <p style={{ color: '#64748b', fontWeight: 500 }}>Vui lòng đăng nhập để tiếp tục...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <Header />
      
      <main className="container" style={{ padding: '60px 0' }}>
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 800, margin: 0, letterSpacing: '-1px', color: '#1e293b' }}>Thông tin tài khoản</h1>
          <p style={{ color: '#64748b', marginTop: '8px', fontSize: '15px' }}>Quản lý thông tin cá nhân và bảo mật tài khoản của bạn tại WADDLY.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 320px', gap: '32px', alignItems: 'start' }}>
          
          {/* Sidebar Area */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="brutalist-card" style={{ textAlign: 'center', padding: '32px 24px' }}>
              <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 20px' }}>
                <img 
                  src={user.avatar_url || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user.full_name || 'User') + "&background=random"} 
                  alt="Avatar" 
                  style={{ width: '100%', height: '100%', borderRadius: '50%', border: '4px solid #f1f5f9', objectFit: 'cover' }} 
                />
                <button 
                  onClick={handleAvatarClick}
                  disabled={loading}
                  style={{ 
                    position: 'absolute', bottom: 0, right: 0, background: 'white', 
                    border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
                    borderRadius: '50%', width: '34px', height: '34px', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', 
                    cursor: 'pointer', transition: 'all 0.3s' 
                  }}
                >
                  {loading ? <Loader2 className="animate-spin" size={14} /> : <Camera size={16} color="var(--primary-color)" />}
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  style={{ display: 'none' }} 
                  accept="image/*"
                />
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: 800, color: '#1e293b' }}>{user.full_name || 'Người dùng'}</h3>
              <div style={{ display: 'inline-block', fontSize: '11px', background: '#fef3c7', color: '#d97706', padding: '4px 14px', borderRadius: '20px', fontWeight: 800 }}>HẠNG VÀNG</div>
            </div>

            <div className="brutalist-card" style={{ padding: '12px' }}>
              <div className="sidebar-item active">
                <User size={18} /> Thông tin tài khoản
              </div>
              <div className="sidebar-item">
                <Package size={18} /> Đơn hàng của tôi
              </div>
              <div className="sidebar-item">
                <MapPin size={18} /> Địa chỉ giao hàng
              </div>
              <div className="sidebar-item">
                <Heart size={18} /> Sản phẩm yêu thích
              </div>
              <div style={{ borderTop: '1px solid #f1f5f9', margin: '12px 8px' }}></div>
              <div className="sidebar-item" onClick={handleLogout} style={{ color: '#ef4444' }}>
                <LogOut size={18} /> Đăng xuất
              </div>
            </div>
          </div>

          {/* Main Profile Form */}
          <div className="brutalist-card" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
              <div style={{ width: '36px', height: '36px', background: 'rgba(var(--primary-rgb), 0.1)', color: 'var(--primary-color)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={20} /> 
              </div>
              <h2 style={{ fontSize: '20px', fontWeight: 800, margin: 0, color: '#1e293b' }}>Hồ sơ cá nhân</h2>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><User size={14} /> Họ và tên</span>
                  </label>
                  <input 
                    type="text" 
                    name="fullName"
                    className="form-input" 
                    value={formData.fullName} 
                    onChange={handleInputChange}
                    placeholder="Nhập họ tên"
                    style={{ borderRadius: '10px', background: '#f8fafc', padding: '12px 16px' }} 
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Phone size={14} /> Số điện thoại</span>
                  </label>
                  <input 
                    type="text" 
                    name="phone"
                    className="form-input" 
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="09xx xxx xxx" 
                    style={{ borderRadius: '10px', background: '#f8fafc', padding: '12px 16px' }} 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={14} /> Email</span>
                  </label>
                  <input 
                    type="email" 
                    className="form-input" 
                    defaultValue={user.email} 
                    disabled 
                    style={{ background: '#f1f5f9', borderRadius: '10px', padding: '12px 16px', color: '#94a3b8', cursor: 'not-allowed' }} 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={14} /> Ngày sinh</span>
                  </label>
                  <input 
                    type="date" 
                    name="dateOfBirth"
                    className="form-input" 
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    style={{ borderRadius: '10px', background: '#f8fafc', padding: '12px 16px' }} 
                  />
                </div>
              </div>

              <div style={{ marginTop: '32px' }}>
                <button 
                  type="submit" 
                  className="brutalist-btn" 
                  disabled={loading}
                  style={{ 
                    padding: '16px 40px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '10px',
                    justifyContent: 'center',
                    minWidth: '200px'
                  }}
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : 'Lưu thay đổi'}
                </button>
              </div>
            </form>
            
            <div style={{ marginTop: '56px', borderTop: '1px solid #f1f5f9', paddingTop: '40px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <div style={{ width: '36px', height: '36px', background: '#fff7ed', color: '#f97316', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MapPin size={20} />
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, margin: 0, color: '#1e293b' }}>Địa chỉ mặc định</h2>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px', border: '1px solid #e2e8f0', borderRadius: '16px', background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                    <span style={{ fontWeight: 800, fontSize: '16px', color: '#1e293b' }}>{user.full_name}</span>
                    <span style={{ color: '#cbd5e1' }}>|</span>
                    <span style={{ color: '#64748b', fontWeight: 600 }}>{user.phone || 'Chưa cập nhật'}</span>
                    <span style={{ fontSize: '10px', background: 'rgba(var(--primary-rgb), 0.1)', color: 'var(--primary-color)', padding: '4px 12px', borderRadius: '6px', fontWeight: 800, marginLeft: '8px' }}>MẶC ĐỊNH</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '14px', color: '#64748b', lineHeight: 1.6 }}>Số 123, Đường Võ Văn Ngân, Phường Linh Chiểu, TP. Thủ Đức, TP. Hồ Chí Minh</p>
                </div>
                <button style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '12px 24px', borderRadius: '10px', fontWeight: 800, fontSize: '13px', color: '#1e293b', cursor: 'pointer', transition: 'all 0.3s' }}>Thay đổi</button>
              </div>
            </div>
          </div>

          {/* Statistics Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
             <div className="brutalist-card" style={{ padding: '24px' }}>
               <h3 style={{ margin: '0 0 24px', fontSize: '18px', fontWeight: 800, color: '#1e293b' }}>Thống kê</h3>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                 {stats.map((s, idx) => (
                   <div key={idx} className="stat-card" style={{ margin: 0, padding: '16px', border: '1px solid #f1f5f9', borderRadius: '12px' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                       <div style={{ background: '#f8fafc', color: '#334155', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         {s.icon}
                       </div>
                       <div>
                         <div style={{ fontSize: '11px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
                         <div style={{ fontSize: '22px', fontWeight: 900, color: '#1e293b' }}>{s.count}</div>
                       </div>
                     </div>
                     <ChevronRight size={18} color="#cbd5e1" />
                   </div>
                 ))}
               </div>
             </div>

             <div className="brutalist-card" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', border: 'none', color: 'white', padding: '32px' }}>
               <div style={{ width: '44px', height: '44px', background: 'rgba(255,255,255,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                 <Star size={24} color="#fbbf24" fill="#fbbf24" />
               </div>
               <div style={{ fontSize: '12px', fontWeight: 800, opacity: 0.6, letterSpacing: '1.5px', textTransform: 'uppercase' }}>HẠNG THÀNH VIÊN</div>
               <div style={{ fontSize: '26px', fontWeight: 900, color: '#fbbf24', marginTop: '6px' }}>Gold Member</div>
               <div style={{ marginTop: '24px', background: 'rgba(255,255,255,0.1)', height: '8px', borderRadius: '10px', overflow: 'hidden' }}>
                 <div style={{ width: '65%', height: '100%', background: '#fbbf24', boxShadow: '0 0 15px rgba(251, 191, 36, 0.4)' }}></div>
               </div>
               <p style={{ fontSize: '12px', fontWeight: 500, opacity: 0.8, marginTop: '16px', lineHeight: 1.5 }}>Tích lũy thêm 750 điểm để đạt hạng Kim Cương và nhận thêm nhiều ưu đãi đặc quyền.</p>
             </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;