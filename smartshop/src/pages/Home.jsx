import React from 'react';
import { Laptop, Smartphone, MousePointer2, ArrowRight, TrendingUp, ShieldCheck, Zap } from 'lucide-react';
import { useAuth } from '../state/AuthContext';

const CategoryCard = ({ icon: Icon, title, description, count, color }) => (
    <div style={{
        padding: '2.5rem',
        borderRadius: '24px',
        cursor: 'pointer',
        transition: 'var(--transition)',
        position: 'relative',
        overflow: 'hidden',
        flex: '1',
        minWidth: '300px'
    }} className="glass category-card">
        <div style={{
            width: '50px',
            height: '50px',
            background: color,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
            color: 'white',
            boxShadow: `0 8px 20px ${color}44`
        }}>
            <Icon size={24} />
        </div>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
            {description}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)' }}>{count} Products Available</span>
            <ArrowRight size={20} className="arrow-icon" style={{ transition: 'var(--transition)' }} />
        </div>

        <style>{`
      .category-card:hover {
        transform: translateY(-10px);
        background: var(--surface-hover);
        border-color: var(--primary);
      }
      .category-card:hover .arrow-icon {
        transform: translateX(5px);
        color: var(--primary);
      }
    `}</style>
    </div>
);

const StatItem = ({ label, value, icon: Icon }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ color: 'var(--primary)', background: 'rgba(251, 191, 36, 0.1)', padding: '0.8rem', borderRadius: '12px' }}>
            <Icon size={20} />
        </div>
        <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{label}</p>
            <p style={{ fontSize: '1.1rem', fontWeight: 700 }}>{value}</p>
        </div>
    </div>
);

const Home = () => {
    const { user } = useAuth();

    const categories = [
        {
            icon: Laptop,
            title: 'High-End PCs',
            description: 'Discover powerful laptops and custom desktops for gaming and professional workflows.',
            count: '124',
            color: '#fbbf24'
        },
        {
            icon: Smartphone,
            title: 'Latest Smartphones',
            description: 'The newest flagship devices with cutting-edge camera technology and performance.',
            count: '86',
            color: '#f59e0b'
        },
        {
            icon: MousePointer2,
            title: 'Premium Peripherals',
            description: 'Precision mice, mechanical keyboards, and high-fidelity headsets for your setup.',
            count: '215',
            color: '#d97706'
        }
    ];

    return (
        <div className="container">
            {/* Hero Section */}
            <section style={{
                padding: '4rem 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                marginBottom: '2rem'
            }}>
                <div style={{
                    background: 'rgba(251, 191, 36, 0.1)',
                    padding: '0.5rem 1.2rem',
                    borderRadius: '30px',
                    color: 'var(--primary)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    marginBottom: '1.5rem',
                    border: '1px solid rgba(251, 191, 36, 0.2)'
                }}>
                    NEW ARRIVALS 2026
                </div>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', maxWidth: '800px', lineHeight: '1.1', color: 'white' }}>
                    Elevate Your Digital Experience with <br />
                    <span className="gradient-text">Premium Electronics.</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', marginBottom: '2.5rem' }}>
                    {user ? (
                        <>Welcome back, <span style={{ color: 'var(--text)', fontWeight: 600 }}>{user.username?.split(' ')[0] || 'User'}</span>. Manage your products and track orders.</>
                    ) : (
                        <>Discover the best deals on high-performance laptops, smartphones, and professional accessories.</>
                    )}
                </p>

                <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <StatItem label="Total Products" value="425" icon={Zap} />
                    <StatItem label="Active Orders" value="1,240" icon={TrendingUp} />
                    <StatItem label="Customer Trust" value="99.9%" icon={ShieldCheck} />
                </div>
            </section>

            {/* Categories Grid */}
            <section style={{ padding: '2rem 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
                    <div>
                        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Product Categories</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Explore our curated collection across different tech sectors.</p>
                    </div>
                    <button style={{
                        background: 'transparent',
                        border: '1px solid var(--border)',
                        padding: '0.8rem 1.5rem',
                        borderRadius: 'var(--radius)',
                        color: 'var(--text)',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        cursor: 'pointer'
                    }}>
                        View All Categories
                    </button>
                </div>

                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                    {categories.map((cat, idx) => (
                        <CategoryCard key={idx} {...cat} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
