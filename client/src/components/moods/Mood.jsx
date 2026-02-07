import React, { useState, useEffect } from 'react';
import { contentService } from '../../api/services';
import './Moods.css';

// استيراد الصور (تأكدي من صحة المسار assests كما في كودك)
import angry from '../../assests/images/angry.jpg'
import happy from '../../assests/images/happy.jpg'
import relax from '../../assests/images/relax.jpg'
import anxious from '../../assests/images/anxious.jpg'
import calm from '../../assests/images/calm.jpg'
import confident from '../../assests/images/confident.jpg'
import reflective from '../../assests/images/reflective.jpg'
import energetic from '../../assests/images/energetic.jpg'
import creative from '../../assests/images/creative.jpg'
import focus from '../../assests/images/focus.jpg'

function Moods() {
    const [activeTop, setActiveTop] = useState(0);
    const [activeBottom, setActiveBottom] = useState(null);
    const [moodsData, setMoodsData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // 1. مصفوفة الصور (كاملة كما كانت)
    const moodImages = {
        "Angry": angry,
        "Happy": happy,
        "Energetic": energetic,
        "Calm": calm,
        "Anxious": anxious,
        "Confident": confident,
        "Reflective": reflective,
        "Creative": creative,
        "Focused": focus,
        "Relaxed": relax
    };

    // 2. قاموس الأوصاف الإنجليزية
    const moodDescriptions = {
        "Angry": "Tame the storm within. Channel your energy into a moment of calm reflection.",
        "Happy": "Radiate positivity! Enhance your joyful moments with flavors that celebrate life.",
        "Energetic": "Power up your day. Boost your productivity with motivating reads.",
        "Calm": "Find your sanctuary. Immerse yourself in a world of peace and soothing notes.",
        "Anxious": "Breathe in, breathe out. Quiet the noise in your mind with grounding drinks.",
        "Confident": "Own your strength. Bold flavors for those ready to lead the way.",
        "Reflective": "A journey inward. Deep notes for moments of profound thought.",
        "Creative": "Unleash your imagination. Spark new ideas with artistic pairings.",
        "Focused": "Zero in on what matters. Sharpen your mind with clarity-boosting blends.",
        "Relaxed": "Unwind and de-stress. Perfect for those quiet evenings of stillness."
    };

    useEffect(() => {
        const fetchMoods = async () => {
            try {
                const response = await contentService.getMoods();
                setMoodsData(response.data?.data || response.data || []);
            } catch (error) {
                console.error("Failed to fetch moods", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchMoods();
    }, []);

    if (isLoading) return <section className="moods-section"><h2>LOADING...</h2></section>;

    const firstRow = moodsData.slice(0, 5);
    const secondRow = moodsData.slice(5, 10);

    return (
        <section className="moods-section">
            <h2 className="title">DISCOVER MOODS</h2>
            
            {/* الصف الأول */}
            <div className="moods-row">
                {firstRow.map((item, index) => (
                    <div key={item.id} style={{ flex: activeTop === index ? 4 : 1, transition: 'all 0.7s ease' }}>
                        <div className={`mood-card ${activeTop === index ? 'active' : ''}`}
                             onClick={() => { setActiveTop(index); setActiveBottom(null); }}>
                            <div className="card-content">
                                {/* عرض الصورة من المصفوفة المحلية */}
                                <div className="circle-img" style={{ backgroundImage: `url(${moodImages[item.name_en]})` }}></div>
                                <div className="text-info">
                                    <h3>{item.name_en}</h3>
                                    <p>{moodDescriptions[item.name_en] || "Experience the vibe."}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* الصف الثاني */}
            <div className="moods-row">
                {secondRow.map((item, index) => {
                    const actualIndex = index + 5;
                    return (
                        <div key={item.id} style={{ flex: activeBottom === actualIndex ? 4 : 1, transition: 'all 0.7s ease' }}>
                            <div className={`mood-card ${activeBottom === actualIndex ? 'active' : 'inactive-bottom'}`}
                                 onClick={() => { setActiveBottom(actualIndex); setActiveTop(null); }}>
                                <div className="card-content">
                                    <div className="circle-img" style={{ backgroundImage: `url(${moodImages[item.name_en]})` }}></div>
                                    <div className="text-info">
                                        <h3>{item.name_en}</h3>
                                        <p>{moodDescriptions[item.name_en] || "Find your vibe."}</p>
                                    </div>
                                    {activeBottom !== actualIndex && <div className="static-label">MOOD</div>}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default Moods;