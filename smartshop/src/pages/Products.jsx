import React, { useState, useEffect } from 'react';
import { Table, Pagination } from '../components/Table';
import { FormField, Input } from '../components/Forms';
import { Package, Plus, Edit2, Trash2, X, Search, Filter, AlertTriangle } from 'lucide-react';
import productService from '../services/productService';
import { formatCurrency } from '../utils/shopUtils';

const ProductModal = ({ isOpen, onClose, product, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        category: 'Laptops',
        price: '',
        availableStock: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || '',
                category: product.category || 'Laptops',
                price: product.price || '',
                availableStock: product.availableStock || ''
            });
        } else {
            setFormData({ name: '', category: 'Laptops', price: '', availableStock: '' });
        }
    }, [product, isOpen]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const payload = {
            ...formData,
            price: parseFloat(formData.price),
            availableStock: parseInt(formData.availableStock, 10)
        };

        try {
            if (product) {
                await productService.update(product.id, payload);
            } else {
                await productService.create(payload);
            }
            onSave();
            onClose();
        } catch (err) {
            setError(err.message || 'An error occurred while saving.');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(5px)'
        }}>
            <div className="glass" style={{ width: '100%', maxWidth: '500px', padding: '2rem', borderRadius: '24px', position: 'relative' }}>
                <button onClick={onClose} style={{ position: 'absolute', right: '1.5rem', top: '1.5rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                    <X size={24} />
                </button>
                <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>{product ? 'Edit Product' : 'Add New Product'}</h2>

                {error && <div style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.9rem', background: 'rgba(239,68,68,0.1)', padding: '0.8rem', borderRadius: '8px' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <FormField label="Product Name">
                        <Input
                            placeholder="e.g., MacBook Pro 16"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </FormField>
                    <FormField label="Category">
                        <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            style={{
                                width: '100%', padding: '0.8rem', background: 'var(--surface)',
                                border: '1px solid var(--border)', borderRadius: '12px', color: 'white'
                            }}
                            required
                        >
                            <option value="Laptops">Laptops</option>
                            <option value="Phones">Phones</option>
                            <option value="Accessories">Accessories</option>
                        </select>
                    </FormField>
                    <FormField label="Price (HT)">
                        <Input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            required
                        />
                    </FormField>
                    <FormField label="Stock Quantity">
                        <Input
                            type="number"
                            placeholder="0"
                            value={formData.availableStock}
                            onChange={(e) => setFormData({ ...formData, availableStock: e.target.value })}
                            required
                        />
                    </FormField>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%', background: 'var(--primary)', color: 'black',
                            border: 'none', padding: '1rem', borderRadius: 'var(--radius)',
                            fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
                            marginTop: '1rem'
                        }}
                    >
                        {loading ? 'Saving...' : (product ? 'Update Product' : 'Create Product')}
                    </button>
                </form>
            </div>
        </div>
    );
};

const DeleteModal = ({ isOpen, onClose, product, onConfirm }) => {
    const [loading, setLoading] = useState(false);

    if (!isOpen || !product) return null;

    const handleConfirm = async () => {
        setLoading(true);
        try {
            await onConfirm();
            onClose();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', zIndex: 1001, backdropFilter: 'blur(5px)'
        }}>
            <div className="glass" style={{ width: '100%', maxWidth: '400px', padding: '2rem', borderRadius: '24px', textAlign: 'center' }}>
                <div style={{ color: '#ef4444', marginBottom: '1rem' }}>
                    <AlertTriangle size={48} />
                </div>
                <h2 style={{ marginBottom: '1rem' }}>Delete Product?</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                    Are you sure you want to delete <strong>{product.name}</strong>?
                    This action may be a soft delete if the product is linked to active orders.
                </p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={onClose} style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: 'none', color: 'white', padding: '0.8rem', borderRadius: '12px', cursor: 'pointer' }}>Cancel</button>
                    <button onClick={handleConfirm} disabled={loading} style={{ flex: 1, background: '#ef4444', border: 'none', color: 'white', padding: '0.8rem', borderRadius: '12px', fontWeight: 600, cursor: 'pointer' }}>
                        {loading ? 'Deleting...' : 'Confirm Delete'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await productService.getAll(searchTerm, '', page, 10);
            setProducts(response.data?.content || []);
            setTotalPages(response.data?.totalPages || 0);
        } catch (error) {
            console.error('Failed to fetch products:', error);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchProducts();
        }, 300);
        return () => clearTimeout(timer);
    }, [page, searchTerm]);

    const handleEdit = (p) => {
        setSelectedProduct(p);
        setIsModalOpen(true);
    };

    const handleDelete = (p) => {
        setSelectedProduct(p);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        await productService.delete(selectedProduct.id);
        fetchProducts();
    };

    const handleAdd = () => {
        setSelectedProduct(null);
        setIsModalOpen(true);
    };

    const columns = [
        { header: 'ID', key: 'id' },
        {
            header: 'Product Name', render: (row) => (
                <div style={{ fontWeight: 600, color: 'white' }}>{row.name}</div>
            )
        },
        { header: 'Category', key: 'category' },
        { header: 'Price (HT)', render: (row) => formatCurrency(row.price) },
        {
            header: 'Stock', render: (row) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{
                        width: '8px', height: '8px', borderRadius: '50%',
                        background: row.availableStock > 10 ? '#10b981' : (row.availableStock > 0 ? '#f59e0b' : '#ef4444')
                    }}></span>
                    {row.availableStock} units
                </div>
            )
        },
        {
            header: 'Actions',
            render: (row) => (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        onClick={() => handleEdit(row)}
                        style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: 'var(--text)', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer' }}
                    >
                        <Edit2 size={16} />
                    </button>
                    <button
                        onClick={() => handleDelete(row)}
                        style={{ background: 'rgba(239, 68, 68, 0.1)', border: 'none', color: '#ef4444', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer' }}
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                        <Package className="gradient-text" /> Inventory Management
                    </h1>
                    <p style={{ color: 'var(--text-muted)' }}>Control your catalog, pricing, and stock levels.</p>
                </div>
                <button
                    onClick={handleAdd}
                    style={{
                        background: 'var(--primary)', color: 'black', border: 'none',
                        padding: '0.8rem 1.5rem', borderRadius: 'var(--radius)',
                        fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer'
                    }}
                >
                    <Plus size={20} /> Add Product
                </button>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search products by name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem',
                            background: 'var(--surface)', border: '1px solid var(--border)',
                            borderRadius: '12px', color: 'white', outline: 'none'
                        }}
                    />
                </div>
                <button style={{
                    background: 'var(--surface)', border: '1px solid var(--border)',
                    color: 'var(--text)', padding: '0.8rem 1.2rem', borderRadius: '12px',
                    display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer'
                }}>
                    <Filter size={18} /> Category
                </button>
            </div>

            <div className="glass" style={{ padding: '2rem', borderRadius: '24px' }}>
                <Table columns={columns} data={products} loading={loading} />
                <Pagination
                    currentPage={page + 1}
                    totalPages={totalPages}
                    onPageChange={(p) => setPage(p - 1)}
                />
            </div>

            <ProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                product={selectedProduct}
                onSave={fetchProducts}
            />

            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                product={selectedProduct}
                onConfirm={confirmDelete}
            />
        </div>
    );
};

export default Products;
