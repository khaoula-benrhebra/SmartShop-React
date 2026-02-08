import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Table = ({ columns, data, loading }) => {
    if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading records...</div>;
    if (!data?.length) return <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No records found.</div>;

    return (
        <div style={{ overflowX: 'auto', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', background: 'var(--surface)' }}>
                <thead>
                    <tr style={{ background: 'var(--background)', color: 'var(--primary)' }}>
                        {columns.map((col, idx) => (
                            <th key={idx} style={{ padding: '1rem', borderBottom: '1px solid var(--border)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase' }}>
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, rowIdx) => (
                        <tr key={rowIdx} style={{ transition: 'var(--transition)' }} className="table-row">
                            {columns.map((col, colIdx) => (
                                <td key={colIdx} style={{ padding: '1rem', borderBottom: '1px solid var(--border)', fontSize: '0.9rem', color: 'var(--text)' }}>
                                    {col.render ? col.render(row) : row[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <style>{`
        .table-row:hover { background: var(--surface-hover); }
      `}</style>
        </div>
    );
};

export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '2rem' }}>
            <button
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                    opacity: currentPage === 1 ? 0.5 : 1
                }}
            >
                <ChevronLeft size={20} />
            </button>

            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Page <span style={{ color: 'var(--text)', fontWeight: 600 }}>{currentPage}</span> of <span style={{ color: 'var(--text)', fontWeight: 600 }}>{totalPages}</span>
            </span>

            <button
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                    opacity: currentPage === totalPages ? 0.5 : 1
                }}
            >
                <ChevronRight size={20} />
            </button>
        </div>
    );
};
