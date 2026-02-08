import React from 'react';
import { Users, Package, ShoppingBag, PieChart, PlusCircle, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, color, icon: Icon, to }) => (
    <Link to={to} style={{ flex: 1, minWidth: '200px', display: 'block', textDecoration: 'none' }}>
        <div className="glass admin-stat-card" style={{ padding: '1.5rem', borderRadius: '20px', transition: 'var(--transition)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ color: color, background: `${color}22`, padding: '0.8rem', borderRadius: '12px' }}>
                    <Icon size={24} />
                </div>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>{title}</p>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'white' }}>{value}</h3>
        </div>
        <style>{`
      .admin-stat-card:hover { transform: translateY(-5px); border-color: var(--primary); }
    `}</style>
    </Link>
);

const AdminDashboard = () => {
    return (
        <div className="container">
            <div style={{ padding: '2rem 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Admin <span className="gradient-text">Dashboard</span></h1>
                        <p style={{ color: 'var(--text-muted)' }}>Welcome to the management portal. Control your inventory and users here.</p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Link to="/products" className="glass" style={{ padding: '0.8rem 1.5rem', borderRadius: 'var(--radius)', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                            <PlusCircle size={20} /> Add Product
                        </Link>
                        <button style={{ background: 'var(--primary)', color: 'black', border: 'none', padding: '0.8rem 1.5rem', borderRadius: 'var(--radius)', fontWeight: 700 }}>
                            Export Reports
                        </button>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
                    <StatCard title="Total Customers" value="1,284" color="#fbbf24" icon={Users} to="/clients" />
                    <StatCard title="Active Products" value="452" color="#fbbf24" icon={Package} to="/products" />
                    <StatCard title="Total Orders" value="8,432" color="#fbbf24" icon={ShoppingBag} to="/orders" />
                    <StatCard title="Revenue" value="€124,500" color="#fbbf24" icon={PieChart} to="/admin" />
                </div>

                <div className="glass" style={{ padding: '2rem', borderRadius: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem' }}>Recent Activity</h2>
                        <Settings size={20} style={{ color: 'var(--text-muted)' }} />
                    </div>
                    <div style={{ minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                        <p>Admin management modules (Users, Products, Orders) will appear here.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
