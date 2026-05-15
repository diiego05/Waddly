import { Globe, Mail, MessageSquare, BookOpen } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ background: 'white', borderTop: '1px solid #eee', paddingTop: '80px', paddingBottom: '40px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.5fr', gap: '60px', marginBottom: '80px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <BookOpen size={24} />
              <span style={{ fontWeight: 800, fontSize: '20px', letterSpacing: '1px' }}>WADDLY</span>
            </div>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.8, marginBottom: '24px', maxWidth: '300px' }}>
              WADDLY is your premium destination for literature, providing a curated selection of books for every curious mind. Since 2026.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <Globe size={18} />
              <Mail size={18} />
              <MessageSquare size={18} />
            </div>
          </div>
          
          <div>
            <h4 style={{ fontSize: '14px', textTransform: 'uppercase', marginBottom: '24px', letterSpacing: '1px' }}>Customer Service</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: '#666' }}>
              <li>Contact Us</li>
              <li>Shipping & Returns</li>
              <li>Order Tracking</li>
              <li>Gift Cards</li>
              <li>FAQs</li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ fontSize: '14px', textTransform: 'uppercase', marginBottom: '24px', letterSpacing: '1px' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: '#666' }}>
              <li>About WADDLY</li>
              <li>Affiliate Program</li>
              <li>Careers</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ fontSize: '14px', textTransform: 'uppercase', marginBottom: '24px', letterSpacing: '1px' }}>Newsletter</h4>
            <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input 
                type="email" 
                placeholder="Your email address" 
                style={{ flex: 1, padding: '12px', border: '1px solid #eee', borderRadius: '4px', fontSize: '14px' }}
              />
              <button style={{ background: 'black', color: 'white', padding: '0 20px', borderRadius: '4px', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase' }}>Subscribe</button>
            </div>
          </div>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f5f5f5', paddingTop: '40px' }}>
          <p style={{ fontSize: '12px', color: '#999' }}>© 2026 WADDLY. ALL RIGHTS RESERVED.</p>
          <div style={{ display: 'flex', gap: '24px', fontSize: '12px', color: '#999', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '1px' }}>
            <span>Accessibility</span>
            <span>Cookie Policy</span>
            <span>Site Map</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
