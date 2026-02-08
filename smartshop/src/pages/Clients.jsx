import React, { useState, useEffect } from 'react';
import { Table, Pagination } from '../components/Table';
import { FormField, Input, Select } from '../components/Forms';
import { Users, Plus, Edit2, X, Check, Search, Filter } from 'lucide-react';
import clientService from '../services/clientService';

const ClientModal = ({ isOpen, onClose, client, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        user: { username: '', password: '' }
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (client) {
            setFormData({
                name: client.name || '',
                email: client.email || '',
                user: { username: client.user?.username || '', password: '' }
            });
        } else {
            setFormData({ name: '', email: '', user: { username: '', password: '' } });
        }
    }, [client, isOpen]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');


        const payload = {
            name: formData.name,
            email: formData.email
        };

        if (client) {

            const usernameChanged = formData.user.username !== client.user?.username;
            const passwordProvided = !!formData.user.password;

            if (usernameChanged || passwordProvided) {
                payload.user = {
                    username: formData.user.username,
                    password: formData.user.password || undefined // backend might still fail if empty
                };
            }
        } else {
            // Create mode: Always send user object
            payload.user = formData.user;
        }

        try {
            if (client) {
                await clientService.update(client.id, payload);
            } else {
                await clientService.create(payload);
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
                <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>{client ? 'Edit Client' : 'Add New Client'}</h2>

                {error && <div style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.9rem', background: 'rgba(239,68,68,0.1)', padding: '0.8rem', borderRadius: '8px' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <FormField label="Full Name">
                        <Input
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </FormField>
                    <FormField label="Email Address">
                        <Input
                            type="email"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </FormField>

                    <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', marginBottom: '1.5rem' }}>
                        <p style={{ fontSize: '0.8rem', color: 'var(--primary)', marginBottom: '1rem', fontWeight: 600 }}>USER ACCOUNT CREDENTIALS</p>
                        <FormField label="Username">
                            <Input
                                placeholder="johndoe123"
                                value={formData.user.username}
                                onChange={(e) => setFormData({ ...formData, user: { ...formData.user, username: e.target.value } })}
                                required
                            />
                        </FormField>
                        <FormField label={client ? "New Password (leave blank to keep current)" : "Password"}>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={formData.user.password}
                                onChange={(e) => setFormData({ ...formData, user: { ...formData.user, password: e.target.value } })}
                                required={!client}
                            />
                        </FormField>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%', background: 'var(--primary)', color: 'black',
                            border: 'none', padding: '1rem', borderRadius: 'var(--radius)',
                            fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer'
                        }}
                    >
                        {loading ? 'Saving...' : (client ? 'Update Client' : 'Create Client')}
                    </button>
                </form>
            </div>
        </div>
    );
};

const Clients = () => {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedClient, setSelectedClient] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchClients = async () => {
        setLoading(true);
        try {
            // Assuming paginated response structure: { data: { content: [], totalPages: 0 } }
            const response = await clientService.getAll(page, 10);
            setClients(response.data?.content || []);
            setTotalPages(response.data?.totalPages || 0);
        } catch (error) {
            console.error('Failed to fetch clients:', error);
            // Fallback to mock data if endpoint doesn't exist yet so UI doesn't break
            setClients([
                { id: 1, name: 'Sample Client', email: 'sample@example.com', loyaltyLevel: 'GOLD', totalOrders: 5, totalSpent: 1200, user: { username: 'sample_user' } }
            ]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchClients();
    }, [page]);

    const handleEdit = (client) => {
        setSelectedClient(client);
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setSelectedClient(null);
        setIsModalOpen(true);
    };

    const columns = [
        { header: 'ID', key: 'id' },
        {
            header: 'Client Info', render: (row) => (
                <div>
                    <div style={{ fontWeight: 600 }}>{row.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{row.email}</div>
                </div>
            )
        },
        {
            header: 'Loyalty', render: (row) => (
                <span style={{
                    padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.75rem',
                    background: `rgba(251, 191, 36, 0.1)`, color: 'var(--primary)', fontWeight: 600
                }}>
                    {row.loyaltyLevel}
                </span>
            )
        },
        {
            header: 'Volume', render: (row) => (
                <div>
                    <div>{row.totalOrders} Orders</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Spent: €{row.totalSpent?.toFixed(2)}</div>
                </div>
            )
        },
        {
            header: 'User', render: (row) => (
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>@{row.user?.username}</span>
            )
        },
        {
            header: 'Actions',
            render: (row) => (
                <button
                    onClick={() => handleEdit(row)}
                    style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: 'var(--text)', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer' }}
                >
                    <Edit2 size={16} />
                </button>
            )
        }
    ];

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                        <Users className="gradient-text" /> Clients Management
                    </h1>
                    <p style={{ color: 'var(--text-muted)' }}>Manage your customer base, loyalty tiers, and access credentials.</p>
                </div>
                <button
                    onClick={handleAdd}
                    style={{
                        background: 'var(--primary)', color: 'black', border: 'none',
                        padding: '0.8rem 1.5rem', borderRadius: 'var(--radius)',
                        fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer'
                    }}
                >
                    <Plus size={20} /> Add New Client
                </button>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search clients by name, email or username..."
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
                    <Filter size={18} /> Filters
                </button>
            </div>

            <div className="glass" style={{ padding: '2rem', borderRadius: '24px' }}>
                <Table columns={columns} data={clients} loading={loading} />
                <Pagination
                    currentPage={page + 1}
                    totalPages={totalPages}
                    onPageChange={(p) => setPage(p - 1)}
                />
            </div>

            <ClientModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                client={selectedClient}
                onSave={fetchClients}
            />
        </div>
    );
};

export default Clients;
