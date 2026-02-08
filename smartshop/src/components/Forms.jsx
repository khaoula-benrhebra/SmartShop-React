import React from 'react';

export const FormField = ({ label, error, children }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.2rem' }}>
        {label && <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>{label}</label>}
        {children}
        {error && <span style={{ fontSize: '0.75rem', color: '#f87171' }}>{error}</span>}
    </div>
);

export const Input = ({ value, onChange, placeholder, type = "text", icon: Icon, required, ...props }) => (
    <div style={{ position: 'relative' }}>
        {Icon && (
            <Icon
                size={18}
                style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)'
                }}
            />
        )}
        <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            style={{
                width: '100%',
                padding: `0.75rem 1rem 0.75rem ${Icon ? '2.8rem' : '1rem'}`,
                background: 'var(--background)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                color: 'var(--text)',
                fontSize: '0.9rem',
                outline: 'none',
                transition: 'var(--transition)'
            }}
            className="form-input"
            {...props}
        />
        <style>{`
      .form-input:focus { border-color: var(--primary); box-shadow: 0 0 0 2px rgba(251, 191, 36, 0.1); }
    `}</style>
    </div>
);

export const Select = ({ label, value, onChange, options, ...props }) => (
    <select
        value={value}
        onChange={onChange}
        style={{
            width: '100%',
            padding: '0.75rem 1rem',
            background: 'var(--background)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'var(--text)',
            fontSize: '0.9rem',
            outline: 'none',
            appearance: 'none',
            backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E")',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 1rem center',
            backgroundSize: '1.2em'
        }}
        {...props}
    >
        {options.map((opt, idx) => (
            <option key={idx} value={opt.value}>{opt.label}</option>
        ))}
    </select>
);
