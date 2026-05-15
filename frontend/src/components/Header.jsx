import React from 'react';
import { Search, Heart, ShoppingCart, User, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Header = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <header style={{ borderBottom: '1px solid #eee', padding: '16px 0', background: 'white', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'inherit', textDecoration: 'none' }}>
          <BookOpen size={24} />
          <span style={{ fontWeight: 800, fontSize: '20px', letterSpacing: '1px' }}>WADDLY</span>
        </Link>
        
        <div style={{ flex: 1, margin: '0 40px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
          <input 
            type="text" 
            placeholder="Search for titles, authors, or genres..." 
            style={{ width: '100%', padding: '12px 12px 12px 48px', border: '1px solid #eee', borderRadius: '4px', background: '#fcfcfc', fontSize: '14px' }}
          />
        </div>
        
        <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ display: 'flex', gap: '20px', fontSize: '14px', fontWeight: 600 }}>
            <Link to="/" style={{ color: '#4b39b5', textDecoration: 'none' }}>Home</Link>
            <Link to="/categories" style={{ color: '#4b39b5', textDecoration: 'none' }}>Categories</Link>
            <Link to="/deals" style={{ color: '#4b39b5', textDecoration: 'none' }}>Deals</Link>
          </div>
          <div style={{ display: 'flex', gap: '16px', color: '#333', alignItems: 'center' }}>
            <Heart size={20} cursor="pointer" />
            <div style={{ position: 'relative', cursor: 'pointer' }}>
              <ShoppingCart size={20} />
              <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'black', color: 'white', fontSize: '10px', width: '16px', height: '16px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>0</span>
            </div>
            
            {user ? (
              <Link to="/profile" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                {user.avatar_url ? (
                  <img 
                    src={user.avatar_url} 
                    alt="Profile" 
                    style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #4b39b5' }} 
                  />
                ) : (
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 700 }}>
                    {user.full_name?.charAt(0) || 'U'}
                  </div>
                )}
              </Link>
            ) : (
              <Link to="/login" style={{ textDecoration: 'none' }}>
                <button style={{ 
                  background: 'var(--primary-color)', 
                  color: 'white', 
                  border: 'none', 
                  padding: '8px 20px', 
                  borderRadius: '4px', 
                  fontWeight: 700, 
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer'
                }}>
                  <User size={18} /> Đăng nhập
                </button>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
