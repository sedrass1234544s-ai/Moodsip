import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import axios from '../../api/axios';
import { userService } from '../../api/services';
import './UserDashboard.css';

const UserDashboard = () => {
    const [user, setUser] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [deleteConfirmEntry, setDeleteConfirmEntry] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [userRes, historyRes] = await Promise.all([
                    axios.get('/user'),
                    userService.getHistory(),
                ]);
                setUser(userRes.data?.data ?? userRes.data);
                setHistory(historyRes.data?.data ?? []);
            } catch (err) {
                console.error("Dashboard Fetch Error:", err);
                setError("فشل في تحميل بيانات الملف الشخصي");
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) return <div className="dashboard-loading">جاري تجهيز بياناتك... ☕</div>;
    if (error) return <div className="dashboard-error">{error}</div>;

    const latest = history[0];
    const suggestion = latest?.suggestion;

    const handleDeleteConfirm = async (entry) => {
        if (!entry?.id) return;
        setDeletingId(entry.id);
        try {
            await userService.deleteHistory(entry.id);
            setHistory((prev) => prev.filter((e) => e.id !== entry.id));
            setDeleteConfirmEntry(null);
        } catch (err) {
            console.error('Delete history failed:', err);
        } finally {
            setDeletingId(null);
        }
    };

    const handleDeleteCancel = () => {
        setDeleteConfirmEntry(null);
    };

    return (
        <div className="moodsip-dashboard">
            {deleteConfirmEntry && (
                <div className="delete-modal-overlay" onClick={handleDeleteCancel}>
                    <div className="delete-modal" onClick={(e) => e.stopPropagation()}>
                        <p className="delete-modal-text">هل أنت متأكد من حذف هذا الاقتراح؟</p>
                        <div className="delete-modal-actions">
                            <button type="button" className="delete-modal-btn delete-modal-cancel" onClick={handleDeleteCancel}>
                                إلغاء
                            </button>
                            <button
                                type="button"
                                className="delete-modal-btn delete-modal-confirm"
                                onClick={() => handleDeleteConfirm(deleteConfirmEntry)}
                                disabled={deletingId === deleteConfirmEntry.id}
                            >
                                {deletingId === deleteConfirmEntry.id ? 'جاري الحذف...' : 'حذف'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <aside className="dashboard-sidebar">
                <div className="sidebar-brand">MoodSip</div>
                <Link to="/" className="sidebar-back-btn">العودة للموقع</Link>
            </aside>

            <main className="dashboard-body">
                <header className="body-header">
                    <div className="welcome">
                        <h1>مرحباً، {user?.name || 'صديقنا العزيز'}! ✨</h1>
                        <p>طاب يومك مع MoodSip. استعد لاكتشاف ما يناسب مزاجك اليوم.</p>
                    </div>
                </header>

                <div className="status-grid">
                    <div className="status-item">
                        <span className="status-icon">🍵</span>
                        <div className="status-text">
                            <h4>آخر مشروب</h4>
                            <p>{suggestion?.coffee?.name ?? '—'}</p>
                        </div>
                    </div>
                    <div className="status-item">
                        <span className="status-icon">📖</span>
                        <div className="status-text">
                            <h4>آخر كتاب</h4>
                            <p>{suggestion?.book?.name ?? '—'}</p>
                        </div>
                    </div>
                    <div className="status-item">
                        <span className="status-icon">🎯</span>
                        <div className="status-text">
                            <h4>نشاط مقترح</h4>
                            <p>{suggestion?.activity?.name ?? '—'}</p>
                        </div>
                    </div>
                </div>

                <section className="history-section">
                    <h2 className="history-title">سجل الاقتراحات</h2>
                    {history.length === 0 ? (
                        <p className="history-empty">لا يوجد سجل بعد. خذ الاختبار لتحصل على توصياتك الأولى.</p>
                    ) : (
                        <div className="history-list">
                            {history.map((entry) => (
                                <div key={entry.id ?? entry.date} className={`history-card ${deletingId === entry.id ? 'history-card-deleting' : ''}`}>
                                    <div className="history-card-header">
                                        <span className="history-date">
                                            {entry.date ? new Date(entry.date).toLocaleDateString('ar-SA') : '—'}
                                        </span>
                                        <button
                                            type="button"
                                            className="history-delete-btn"
                                            onClick={() => setDeleteConfirmEntry(entry)}
                                            title="حذف"
                                            aria-label="حذف"
                                            disabled={deletingId != null}
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                    <div className="history-card-grid">
                                        {entry.suggestion?.book && (
                                            <div className="history-card-item">
                                                <span className="history-card-icon">📖</span>
                                                <div className="history-card-text">
                                                    <h4>كتاب</h4>
                                                    <p>{entry.suggestion.book.name}</p>
                                                </div>
                                            </div>
                                        )}
                                        {entry.suggestion?.coffee && (
                                            <div className="history-card-item">
                                                <span className="history-card-icon">🍵</span>
                                                <div className="history-card-text">
                                                    <h4>مشروب</h4>
                                                    <p>{entry.suggestion.coffee.name}</p>
                                                </div>
                                            </div>
                                        )}
                                        {entry.suggestion?.activity && (
                                            <div className="history-card-item">
                                                <span className="history-card-icon">🎯</span>
                                                <div className="history-card-text">
                                                    <h4>نشاط</h4>
                                                    <p>{entry.suggestion.activity.name}</p>
                                                </div>
                                            </div>
                                        )}
                                        {entry.suggestion?.mood && (
                                            <div className="history-card-item">
                                                <span className="history-card-icon">😊</span>
                                                <div className="history-card-text">
                                                    <h4>المزاج</h4>
                                                    <p>{entry.suggestion.mood.name}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    {entry.answers?.length > 0 && (
                                        <div className="history-answers">
                                            <strong>إجابات الاختبار</strong>
                                            <ul>
                                                {entry.answers.map((a, i) => (
                                                    <li key={i}>{a.question?.question ?? '—'}: {a.answer ?? a.answer_en ?? a.answer_ar ?? '—'}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
};

export default UserDashboard;