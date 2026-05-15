import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { 
  User, Package, MapPin, Heart, LogOut, 
  ChevronRight, Star, CreditCard, Camera 
} from 'lucide-react';
import { logout } from '../redux/authSlice';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const stats = [
    { icon: <Package size={22} />, count: '08', label: 'ĐƠN HÀNG HIỆN TẠI' },
    { icon: <Star size={22} />, count: '1.250', label: 'ĐIỂM TÍCH LŨY' },
    { icon: <CreditCard size={22} />, count: '03', label: 'VOUCHER KHẢ DỤNG' },
  ];

  if (!user) {
    return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Vui lòng đăng nhập...</div>;
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <Header />
      
      <main className="container" style={{ padding: '60px 0' }}>
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 700, margin: 0, letterSpacing: '-0.5px' }}>Thông tin tài khoản</h1>
          <p style={{ color: '#64748b', marginTop: '8px', fontSize: '15px' }}>Quản lý thông tin cá nhân và bảo mật tài khoản của bạn tại WADDLY.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 320px', gap: '32px', alignItems: 'start' }}>
          
          {/* Sidebar Area */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="brutalist-card" style={{ textAlign: 'center', padding: '32px 24px' }}>
              <div style={{ position: 'relative', width: '96px', height: '96px', margin: '0 auto 20px' }}>
                <img 
                  src={user.avatar_url || "https://i.pravatar.cc/150?u=minhanh"} 
                  alt="Avatar" 
                  style={{ width: '100%', height: '100%', borderRadius: '50%', border: '4px solid #f1f5f9', objectFit: 'cover' }} 
                />
                <button style={{ position: 'absolute', bottom: 0, right: 0, background: 'white', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.3s' }}>
                  <Camera size={14} color="var(--primary-color)" />
                </button>
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: 700 }}>{user.full_name || 'Người dùng'}</h3>
              <div style={{ display: 'inline-block', fontSize: '11px', background: '#fef3c7', color: '#d97706', padding: '4px 12px', borderRadius: '20px', fontWeight: 800 }}>HẠNG VÀNG</div>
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px' }}>
              <div style={{ width: '32px', height: '32px', background: '#f0f4ff', color: 'var(--primary-color)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={18} /> 
              </div>
              <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Hồ sơ cá nhân</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div className="form-group">
                <label className="form-label" style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>HỌ VÀ TÊN</label>
                <input type="text" className="form-input" defaultValue={user.full_name} style={{ borderRadius: '8px', background: '#f8fafc' }} />
              </div>
              <div className="form-group">
                <label className="form-label" style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>SỐ ĐIỆN THOẠI</label>
                <input type="text" className="form-input" placeholder="0901 234 567" style={{ borderRadius: '8px', background: '#f8fafc' }} />
              </div>
              <div className="form-group">
                <label className="form-label" style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>EMAIL</label>
                <input type="email" className="form-input" defaultValue={user.email} disabled style={{ background: '#f1f5f9', borderRadius: '8px' }} />
              </div>
              <div className="form-group">
                <label className="form-label" style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>NGÀY SINH</label>
                <input type="date" className="form-input" defaultValue="1998-10-15" style={{ borderRadius: '8px', background: '#f8fafc' }} />
              </div>
            </div>

            <div style={{ margin: '32px 0' }}>
              <label className="form-label" style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>GIỚI TÍNH</label>
              <div style={{ display: 'flex', gap: '32px', marginTop: '12px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '15px' }}>
                  <input type="radio" name="gender" style={{ accentColor: 'var(--primary-color)', width: '18px', height: '18px' }} /> Nam
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '15px' }}>
                  <input type="radio" name="gender" defaultChecked style={{ accentColor: 'var(--primary-color)', width: '18px', height: '18px' }} /> Nữ
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '15px' }}>
                  <input type="radio" name="gender" style={{ accentColor: 'var(--primary-color)', width: '18px', height: '18px' }} /> Khác
                </label>
              </div>
            </div>

            <button className="brutalist-btn" style={{ padding: '14px 32px' }}>Lưu thay đổi</button>
            
            <div style={{ marginTop: '56px', borderTop: '1px solid #f1f5f9', paddingTop: '40px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                <div style={{ width: '32px', height: '32px', background: '#fff7ed', color: '#f97316', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MapPin size={18} />
                </div>
                <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Địa chỉ mặc định</h2>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px', border: '1px solid #e2e8f0', borderRadius: '12px', background: '#fff' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <span style={{ fontWeight: 700, fontSize: '16px' }}>{user.full_name}</span>
                    <span style={{ color: '#cbd5e1' }}>|</span>
                    <span style={{ color: '#64748b', fontWeight: 500 }}>0901 234 567</span>
                    <span style={{ fontSize: '10px', background: '#f1f5f9', color: '#64748b', padding: '3px 10px', borderRadius: '4px', fontWeight: 700, marginLeft: '8px' }}>MẶC ĐỊNH</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '14px', color: '#64748b', lineHeight: 1.6 }}>Số 123, Đường Võ Văn Ngân, Phường Linh Chiểu, TP. Thủ Đức, TP. Hồ Chí Minh</p>
                </div>
                <button style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '10px 20px', borderRadius: '8px', fontWeight: 700, fontSize: '13px', cursor: 'pointer', transition: 'all 0.3s' }}>Thay đổi</button>
              </div>
            </div>
          </div>

          {/* Statistics Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
             <div className="brutalist-card" style={{ padding: '24px' }}>
               <h3 style={{ margin: '0 0 24px', fontSize: '18px', fontWeight: 700 }}>Thống kê</h3>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                 {stats.map((s, idx) => (
                   <div key={idx} className="stat-card" style={{ margin: 0 }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                       <div style={{ background: '#f1f5f9', color: '#334155', width: '42px', height: '42px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         {s.icon}
                       </div>
                       <div>
                         <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8' }}>{s.label}</div>
                         <div style={{ fontSize: '20px', fontWeight: 800, color: '#1e293b' }}>{s.count}</div>
                       </div>
                     </div>
                     <ChevronRight size={18} color="#cbd5e1" />
                   </div>
                 ))}
               </div>
             </div>

             <div className="brutalist-card" style={{ background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)', border: 'none', color: 'white' }}>
               <div style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                 <Star size={20} color="#fbbf24" fill="#fbbf24" />
               </div>
               <div style={{ fontSize: '11px', fontWeight: 700, opacity: 0.7, letterSpacing: '1px' }}>HẠNG THÀNH VIÊN</div>
               <div style={{ fontSize: '24px', fontWeight: 800, color: '#fbbf24', marginTop: '4px' }}>Gold Member</div>
               <div style={{ marginTop: '20px', background: 'rgba(255,255,255,0.1)', height: '6px', borderRadius: '10px', overflow: 'hidden' }}>
                 <div style={{ width: '65%', height: '100%', background: '#fbbf24' }}></div>
               </div>
               <p style={{ fontSize: '11px', fontWeight: 500, opacity: 0.8, marginTop: '12px' }}>Tích lũy thêm 750 điểm để lên hạng Kim Cương.</p>
             </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
