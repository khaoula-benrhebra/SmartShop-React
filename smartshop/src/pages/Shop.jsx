import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, LayoutGrid, List as ListIcon, Search, Filter, Laptop, Smartphone, MousePointer2, Package } from 'lucide-react';
import productService from '../services/productService';
import { formatCurrency } from '../utils/shopUtils';

const Shop = () => {
    const { category } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState('grid');

    const fetchProducts = async () => {
        setLoading(true);
        try {

            const catMap = {
                'laptops': 'Laptops',
                'phones': 'Phones',
                'accessories': 'Accessories'
            };
            const dbCategory = catMap[category] || '';
            const response = await productService.getAll(searchTerm, dbCategory, 0, 20);
            setProducts(response.data?.content || []);
        } catch (error) {
            console.error('Failed to fetch products:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [category, searchTerm]);

    const categories = [
        { id: 'laptops', name: 'Laptops', icon: <Laptop size={18} /> },
        { id: 'phones', name: 'Phones', icon: <Smartphone size={18} /> },
        { id: 'accessories', name: 'Accessories', icon: <MousePointer2 size={18} /> }
    ];

    return (
        <div className="container" style={{ padding: '3rem 0' }}>
            <div style={{ display: 'flex', gap: '2rem' }}>
                {/* Sidebar Filters */}
                <div style={{ width: '250px', flexShrink: 0 }}>
                    <div className="glass" style={{ padding: '1.5rem', borderRadius: '20px' }}>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Filter size={18} /> Categories
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {categories.map(cat => (
                                <Link
                                    key={cat.id}
                                    to={`/products/category/${cat.id}`}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '0.8rem',
                                        padding: '0.8rem 1rem', borderRadius: '12px',
                                        background: category === cat.id ? 'var(--primary)' : 'rgba(255,255,255,0.03)',
                                        color: category === cat.id ? 'black' : 'var(--text)',
                                        fontWeight: category === cat.id ? 700 : 400,
                                        transition: 'var(--transition)'
                                    }}
                                >
                                    {cat.icon} {cat.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '2.2rem', textTransform: 'capitalize' }}>
                            {category ? category : 'All Products'}
                        </h2>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{ position: 'relative' }}>
                                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="text"
                                    placeholder="Search in category..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{
                                        padding: '0.7rem 1rem 0.7rem 2.8rem', background: 'var(--surface)',
                                        border: '1px solid var(--border)', borderRadius: '12px', color: 'white'
                                    }}
                                />
                            </div>
                            <div className="glass" style={{ display: 'flex', padding: '0.3rem', borderRadius: '10px' }}>
                                <button
                                    onClick={() => setViewMode('grid')}
                                    style={{ background: viewMode === 'grid' ? 'rgba(255,255,255,0.1)' : 'none', border: 'none', color: 'white', padding: '0.4rem', borderRadius: '8px', cursor: 'pointer' }}
                                >
                                    <LayoutGrid size={18} />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    style={{ background: viewMode === 'list' ? 'rgba(255,255,255,0.1)' : 'none', border: 'none', color: 'white', padding: '0.4rem', borderRadius: '8px', cursor: 'pointer' }}
                                >
                                    <ListIcon size={18} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '4rem' }}>Loading catalog...</div>
                    ) : products.length > 0 ? (
                        <div style={{
                            display: viewMode === 'grid' ? 'grid' : 'block',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                            gap: '2rem'
                        }}>
                            {products.map(product => (
                                <div key={product.id} className="glass card-hover" style={{ padding: '1.5rem', borderRadius: '24px', position: 'relative', marginBottom: viewMode === 'list' ? '1rem' : 0 }}>
                                    <div style={{
                                        width: '100%', height: '200px', background: 'rgba(255,255,255,0.03)',
                                        borderRadius: '16px', marginBottom: '1.5rem', display: 'flex',
                                        alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        {/* Placeholder for image */}
                                        <div style={{ opacity: 0.2 }}>
                                            {product.category === 'Laptops' ? <Laptop size={80} /> : <Smartphone size={80} />}
                                        </div>
                                    </div>
                                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{product.name}</h4>
                                    <p style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.3rem' }}>{formatCurrency(product.price)}</p>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Stock: {product.availableStock}</span>
                                        <button style={{
                                            background: 'white', color: 'black', border: 'none',
                                            padding: '0.6rem 1rem', borderRadius: '12px', fontWeight: 700,
                                            display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer'
                                        }}>
                                            <ShoppingCart size={16} /> Buy
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="glass" style={{ textAlign: 'center', padding: '4rem', borderRadius: '24px' }}>
                            <Package size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
                            <h3>No products found in this category.</h3>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Shop;
