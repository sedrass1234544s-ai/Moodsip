import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './result.css';
import CursorTrail from '../../components/CursorTrail/CursorTrail'; 
import Footer from '../footer/Footer';

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // استقبال البيانات من صفحة الأسئلة
  const suggestion = location.state?.suggestion;

  // في حال عدم وجود بيانات (وصول مباشر للصفحة مثلاً)
  if (!suggestion) {
    return (
      <div className="results-page-main" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'gold' }}>
        <h1>No result found.</h1>
        <button onClick={() => navigate('/test')} className="add-profile-btn">Take the Test</button>
      </div>
    );
  }

  const { mood, coffee, book, activity } = suggestion;

  // التحقق من وجود البيانات الأساسية
  if (!mood || !coffee || !book) {
    return (
      <div className="results-page-main" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'gold' }}>
        <h1>Incomplete result data.</h1>
        <button onClick={() => navigate('/test')} className="add-profile-btn">Take the Test Again</button>
      </div>
    );
  }

  // الرابط الأساسي للباك إند
  const backendUrl = 'http://localhost:8000/';

  /**
   * دالة جلب الصور المعدلة لتناسب مجلد public/images
   */
 const getImageUrl = (path, type) => {
  if (!path) return `https://placehold.co/400x400?text=${type}`;
  
  // 1. تنظيف المسار من أي زوائد
  let cleanPath = path.replace('storage/', '').replace('images/', '').replace('moods/', '').replace('http://localhost:8000/', '');
  
  let fullUrl = '';

  // 2. توجيه كل نوع لمجلده الصحيح حسب مكان وجوده الحقيقي
  if (type === 'Mood') {
    // المود موجود في مجلد moods مباشرة
    fullUrl = `http://localhost:8000/moods/${cleanPath}`;
  } else {
    // البقية (نشاط، قهوة، كتاب) موجودة داخل مجلد images
    // تأكدي من إضافة المجلد الفرعي إذا لم يكن موجوداً في الداتابيز
    let subFolder = '';
    if (type === 'Activity') subFolder = 'activities/';
    if (type === 'Coffee') subFolder = 'coffees/';
    if (type === 'Book') subFolder = 'books/';

    const finalPath = cleanPath.includes('/') ? cleanPath : `${subFolder}${cleanPath}`;
    fullUrl = `http://localhost:8000/images/${finalPath}`;
  }
  
  console.log(`Smart Loading ${type}:`, fullUrl);
  return fullUrl;
};

  const handleImageError = (e, type) => {
    console.error(`FAILED to load ${type} image:`, e.target.src);
    // صورة احتياطية في حال تعذر الوصول للملف
    e.target.src = `https://placehold.co/600x400?text=${type}`;
  };

  // Handle button clicks to navigate to links
  const handleBookClick = () => {
    if (book?.book_link) {
      window.open(book.book_link, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCoffeeClick = () => {
    // Use the first coffee palace's location link if available
    if (coffee?.coffee_palaces && coffee.coffee_palaces.length > 0 && coffee.coffee_palaces[0]?.location_link) {
      window.open(coffee.coffee_palaces[0].location_link, '_blank', 'noopener,noreferrer');
    }
  };

  const handleActivityClick = () => {
    // Create a search link for the activity
    if (activity?.name_en) {
      const searchQuery = encodeURIComponent(activity.name_en);
      window.open(`https://www.google.com/search?q=${searchQuery}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="results-page-main">
      {/* أيقونة تتبع الماوس */}
      <CursorTrail icon={getImageUrl(mood.icon, 'Mood')} />

      {/* 1. قسم الحالة المزاجية (Hero Section) */}
      <section className="mood-status-section">
        <div className="status-header">
          <h1>YOU'RE <span className="highlight-yellow">{mood.name_en?.toUpperCase()}</span></h1>
          <p className="status-desc">Neural Analysis Complete. Your curated lifestyle path is ready.</p>
        </div>
        <div className="status-image-box">
          <div className="placeholder-icon">
            <img 
              src={getImageUrl(mood.icon, 'Mood')} 
              alt={mood.name_en} 
              className="mood-emoji-large" 
               style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '15px' }} 
              onError={(e) => handleImageError(e, 'Mood')}
            />
          </div>
        </div>
        <button className="add-profile-btn" onClick={() => navigate('/dashboard')}>
          GO TO DASHBOARD
        </button>
      </section>

      {/* 2. قسم توصية القهوة */}
      <section className="recommendation-card">
        <div className="card-image">
          <img 
            src={getImageUrl(coffee.image, 'Coffee')} 
            alt={coffee.name_en} 
            style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '15px' }} 
            onError={(e) => handleImageError(e, 'Coffee')}
          />
          <p className="item-label">COFFEE SELECTION</p>
        </div>
        <div className="card-info">
          <h2>YOUR COFFEE IS <br/> {coffee.name_en?.toUpperCase()}</h2>
          <div className="info-block">
            <h3>WHY THIS BREW?</h3>
            <p>Perfectly balanced to complement your current {mood.name_en} frequency.</p>
          </div>
        </div>
        <button className="action-pill-btn" onClick={handleCoffeeClick}>Brew it</button>
      </section>

      {/* 3. قسم توصية الكتاب */}
      <section className="recommendation-card">
        <div className="card-image">
          <img 
            src={getImageUrl(book.image, 'Book')} 
            alt={book.name_en} 
            style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '15px' }} 
            onError={(e) => handleImageError(e, 'Book')}
          />
          <p className="item-label">BOOK SELECTION</p>
        </div>
        <div className="card-info">
          <h2>YOUR BOOK IS <br/> {book.name_en?.toUpperCase()}</h2>
          {book.author && <p className="book-author">By {book.author}</p>}
          <div className="info-block">
            <h3>COGNITIVE SYNC</h3>
            <p>Resonates with your neural baseline for deeper immersion.</p>
          </div>
        </div>
        <button className="action-pill-btn" onClick={handleBookClick}>Read it</button>
      </section>

      {/* 4. قسم توصية النشاط (الصور التي صممناها) */}
      {activity && (
        <section className="recommendation-card">
          <div className="card-image">
            <img 
              src={getImageUrl(activity.icon, 'Activity')} 
              alt={activity.name_en} 
              style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '15px' }} 
              onError={(e) => handleImageError(e, 'Activity')}
            />
            <p className="item-label">ACTIVITY SELECTION</p>
          </div>
          <div className="card-info">
            <h2>YOUR ACTIVITY IS <br/> {activity.name_en?.toUpperCase()}</h2>
            <div className="info-block">
              <h3>NEURAL GROUNDING</h3>
              <p>Physical engagement in {activity.name_en.toLowerCase()} helps stabilize your mental state.</p>
            </div>
          </div>
          <button className="action-pill-btn" onClick={handleActivityClick}>Start Activity</button>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default Result;