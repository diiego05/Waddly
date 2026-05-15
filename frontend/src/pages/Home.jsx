import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronRight, Star, Plus, ArrowRight, User, ChevronLeft } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Home = () => {
  const categories = [
    { name: 'Fiction', icon: '📖' },
    { name: 'Non-Fiction', icon: '📊' },
    { name: 'Sci-Fi', icon: '⚡' },
    { name: 'Biography', icon: '👤' },
    { name: 'Mystery', icon: '🔍' },
  ];

  const books = [
    { id: 1, title: 'The Midnight Library', author: 'Matt Haig', price: '18.99', rating: 5, tag: 'New', image: '/images/book1.png' },
    { id: 2, title: 'Atomic Habits', author: 'James Clear', price: '22.50', rating: 5, tag: 'Bestseller', image: '/images/book2.png' },
    { id: 3, title: 'Klara and the Sun', author: 'Kazuo Ishiguro', price: '24.00', rating: 4, image: '/images/book1.png' },
    { id: 4, title: 'Project Hail Mary', author: 'Andy Weir', price: '19.95', rating: 5, tag: 'Sale', image: '/images/book2.png' },
    { id: 5, title: 'Crying in H Mart', author: 'Michelle Zauner', price: '16.50', rating: 4, image: '/images/book1.png' },
    { id: 6, title: 'Beautiful World, Where Are You', author: 'Sally Rooney', price: '21.00', rating: 4, tag: 'Bestseller', image: '/images/book2.png' },
    { id: 7, title: 'The Silent Patient', author: 'Alex Michaelides', price: '15.99', rating: 5, image: '/images/book1.png' },
    { id: 8, title: 'Tomorrow, and Tomorrow, and Tomorrow', author: 'Gabrielle Zevin', price: '20.50', rating: 5, tag: 'New', image: '/images/book2.png' },
  ];

  const authors = [
    { name: 'Elena Ferrante', role: 'NOVELIST' },
    { name: 'Yuval Noah Harari', role: 'HISTORIAN' },
    { name: 'Sally Rooney', role: 'CONTEMPORARY' },
    { name: 'Ibrahim Kendi', role: 'SCHOLAR' },
  ];

  return (
    <div style={{ background: 'white', minHeight: '100vh' }}>
      <Header />
      
      <main>
        {/* Hero Section */}
        <section style={{ padding: '80px 0', background: '#f8f8f8' }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '60px' }}>
            <div style={{ flex: 1.2 }}>
              <span style={{ background: 'var(--primary-color)', color: 'white', padding: '4px 12px', fontSize: '10px', fontWeight: 700, borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>New Summer Collection 2026</span>
              <h1 style={{ fontSize: '72px', margin: '24px 0', lineHeight: 1.1 }}>EXPLORE YOUR NEXT READ</h1>
              <p style={{ fontSize: '18px', color: '#666', marginBottom: '40px', maxWidth: '500px' }}>
                Discover thousands of hand-picked titles ranging from gripping mysteries to enlightening non-fiction.
              </p>
              <button style={{ background: 'white', border: '1px solid #eee', padding: '16px 32px', fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                Shop New Arrivals <ChevronRight size={18} />
              </button>
            </div>
            <div style={{ flex: 1, position: 'relative' }}>
              <div style={{ position: 'absolute', width: '100%', height: '100%', border: '1px solid #eee', top: '20px', right: '-20px', zIndex: 0 }}></div>
              <img src="/images/hero.png" alt="Hero" style={{ width: '100%', height: 'auto', display: 'block', position: 'relative', zIndex: 1 }} />
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section style={{ padding: '60px 0', borderBottom: '1px solid #eee' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {categories.map((cat, i) => (
                <div key={i} style={{ textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{ fontSize: '24px', marginBottom: '12px' }}>{cat.icon}</div>
                  <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>{cat.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* New Arrivals */}
        <section style={{ padding: '80px 0' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
              <div>
                <h2 style={{ fontSize: '32px', marginBottom: '8px' }}>NEW ARRIVALS</h2>
                <p style={{ color: '#666', fontSize: '14px' }}>Discover the latest additions to our curated catalog.</p>
              </div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#999' }}>
                SORT BY: <span style={{ color: 'black' }}>LATEST</span>
              </div>
            </div>
            
            <div style={{ position: 'relative' }}>
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={32}
                slidesPerView={4}
                navigation={{
                  nextEl: '.swiper-button-next-custom',
                  prevEl: '.swiper-button-prev-custom',
                }}
                pagination={{ clickable: true, dynamicBullets: true }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                breakpoints={{
                  320: { slidesPerView: 1 },
                  640: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
                  1280: { slidesPerView: 4 },
                }}
                style={{ paddingBottom: '60px' }}
              >
                {books.map(book => (
                  <SwiperSlide key={book.id}>
                    <div className="book-card" style={{ transition: 'all 0.3s' }}>
                      <div style={{ background: '#f5f5f5', height: '400px', marginBottom: '20px', position: 'relative', overflow: 'hidden', borderRadius: '12px' }}>
                        {book.tag && (
                          <span style={{ position: 'absolute', top: '16px', left: '16px', background: book.tag === 'Sale' ? '#ef4444' : 'var(--primary-color)', color: 'white', fontSize: '10px', fontWeight: 700, padding: '4px 10px', borderRadius: '4px', zIndex: 2 }}>{book.tag.toUpperCase()}</span>
                        )}
                        <img src={book.image} alt={book.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div style={{ display: 'flex', gap: '2px', marginBottom: '8px' }}>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={12} fill={i < book.rating ? 'black' : 'none'} stroke={i < book.rating ? 'black' : '#ddd'} />
                        ))}
                      </div>
                      <h3 style={{ fontSize: '16px', marginBottom: '4px' }}>{book.title}</h3>
                      <p style={{ fontSize: '12px', color: '#666', fontStyle: 'italic', marginBottom: '16px' }}>{book.author}</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 700, fontSize: '18px' }}>${book.price}</span>
                        <button style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                          <Plus size={14} /> Add
                        </button>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              
              {/* Custom Navigation Buttons */}
              <div className="swiper-button-prev-custom" style={{ position: 'absolute', left: '-60px', top: '40%', transform: 'translateY(-50%)', zIndex: 10, cursor: 'pointer', background: 'white', padding: '12px', borderRadius: '50%', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <ChevronLeft size={24} />
              </div>
              <div className="swiper-button-next-custom" style={{ position: 'absolute', right: '-60px', top: '40%', transform: 'translateY(-50%)', zIndex: 10, cursor: 'pointer', background: 'white', padding: '12px', borderRadius: '50%', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <ChevronRight size={24} />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Authors */}
        <section style={{ padding: '80px 0', background: '#fafafa' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
              <div>
                <h2 style={{ fontSize: '32px', marginBottom: '8px' }}>FEATURED AUTHORS</h2>
                <p style={{ color: '#666', fontSize: '14px' }}>Meet the minds behind your favorite stories.</p>
              </div>
              <button style={{ border: '1px solid #ddd', padding: '10px 20px', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                View All Authors
              </button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
              {authors.map((author, i) => (
                <div key={i} style={{ background: 'white', border: '1px solid #eee', padding: '40px 20px', textAlign: 'center' }}>
                  <div style={{ width: '80px', height: '80px', background: '#eee', borderRadius: '50%', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={32} color="#999" />
                  </div>
                  <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>{author.name}</h3>
                  <p style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '24px' }}>{author.role}</p>
                  <ArrowRight size={18} style={{ cursor: 'pointer' }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{ padding: '80px 0' }}>
          <div className="container">
            <div style={{ background: 'white', border: '1px solid #eee', padding: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: '48px', marginBottom: '24px', lineHeight: 1.1 }}>Can't find what you're looking for?</h2>
                <p style={{ color: '#666', fontSize: '16px', marginBottom: '32px' }}>Our book experts are here to help you find the perfect read for your mood, interest, or gift needs.</p>
                <button style={{ borderBottom: '2px solid black', paddingBottom: '4px', fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Chat with an expert</button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ display: 'flex' }}>
                  {[...Array(4)].map((_, i) => (
                    <div key={i} style={{ width: '60px', height: '60px', background: '#ccc', border: '4px solid white', borderRadius: '50%', marginLeft: i === 0 ? 0 : '-15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <User size={24} color="white" />
                    </div>
                  ))}
                </div>
                <span style={{ marginLeft: '20px', fontSize: '14px', fontWeight: 700, color: '#999' }}>+12</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
