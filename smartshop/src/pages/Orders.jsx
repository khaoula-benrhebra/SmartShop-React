import React, { useState } from 'react';
import { Table, Pagination } from '../components/Table';
import { ShoppingBag, Eye } from 'lucide-react';
import { formatCurrency } from '../utils/shopUtils';

const Orders = () => {
    const [page, setPage] = useState(1);

    const columns = [
        { header: 'Order ID', key: 'id' },
        { header: 'Client', key: 'client' },
        { header: 'Date', key: 'date' },
        { header: 'Total', render: (row) => formatCurrency(row.total) },
        {
            header: 'Payment',
            render: (row) => (
                <span style={{
                    fontSize: '0.75rem',
                    color: row.split ? 'var(--primary)' : 'var(--text-muted)'
                }}>
                    {row.split ? 'Split Payment' : 'Full Payment'}
                </span>
            )
        },
        {
            header: 'Action',
            render: (row) => (
                <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer' }}>
                    <Eye size={18} />
                </button>
            )
        }
    ];

    const mockData = [
        { id: '#ORD-7742', client: 'Alice Smith', date: '2026-02-08', total: 1250, split: true },
        { id: '#ORD-7743', client: 'Bob Johnson', date: '2026-02-07', total: 450, split: false },
        { id: '#ORD-7744', client: 'John Doe', date: '2026-02-07', total: 89.99, split: false },
    ];

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                        <ShoppingBag className="gradient-text" /> Commandes
                    </h1>
                    <p style={{ color: 'var(--text-muted)' }}>Track sales, payments and fulfillment.</p>
                </div>
            </div>

            <div className="glass" style={{ padding: '2rem', borderRadius: '24px' }}>
                <Table columns={columns} data={mockData} />
                <Pagination currentPage={page} totalPages={12} onPageChange={setPage} />
            </div>
        </div>
    );
};

export default Orders;
