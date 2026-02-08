import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, Search, Laptop, Smartphone, MousePointer2, PieChart, Users, Package, ShoppingBag } from 'lucide-react';
import { useAuth } from '../state/AuthContext';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass" style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            height: '70px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 2rem',
            zIndex: 1000,
            borderTop: 'none',
            borderLeft: 'none',
            borderRight: 'none'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ShoppingCart size={28} />
                    <span className="gradient-text">SmartShop</span>
                </Link>

                {isAuthenticated && (
                    <div style={{ display: 'flex', gap: '1.5rem', marginLeft: '1rem' }}>
                        <Link to="/products/category/laptops" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            <Laptop size={18} /> Laptops
                        </Link>
                        <Link to="/products/category/phones" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            <Smartphone size={18} /> Phones
                        </Link>
                        <Link to="/products/category/accessories" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            <MousePointer2 size={18} /> Peripherals
                        </Link>
                        {user?.role === 'ADMIN' && (
                            <>
                                <Link to="/clients" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <Users size={18} /> Clients
                                </Link>
                                <Link to="/products" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <Package size={18} /> Inventory
                                </Link>
                                <Link to="/orders" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <ShoppingBag size={18} /> Orders
                                </Link>
                                <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600 }}>
                                    <PieChart size={18} /> Stats
                                </Link>
                            </>
                        )}
                    </div>
                )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                {isAuthenticated ? (
                    <>
                        <div style={{ position: 'relative' }}>
                            <Search size={20} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="text"
                                placeholder="Search products..."
                                style={{
                                    background: 'var(--surface)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '20px',
                                    padding: '0.5rem 1rem 0.5rem 2.2rem',
                                    color: 'var(--text)',
                                    width: '200px',
                                    fontSize: '0.85rem'
                                }}
                            />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', paddingLeft: '1rem', borderLeft: '1px solid var(--border)' }}>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.name}</p>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{user.role}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                style={{
                                    background: 'var(--surface)',
                                    border: 'none',
                                    color: 'var(--text)',
                                    padding: '0.5rem',
                                    borderRadius: '50%',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'var(--transition)'
                                }}
                                className="hover-effect"
                                title="Logout"
                            >
                                <LogOut size={18} />
                            </button>
                        </div>
                    </>
                ) : (
                    <Link to="/login" style={{
                        padding: '0.6rem 1.5rem',
                        background: 'var(--primary)',
                        color: 'black',
                        borderRadius: 'var(--radius)',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        boxShadow: '0 4px 14px rgba(251, 191, 36, 0.4)'
                    }}>
                        Login
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
