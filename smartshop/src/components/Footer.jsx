import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            padding: '2rem 1rem',
            backgroundColor: 'var(--surface)',
            borderTop: '1px solid var(--border)',
            marginTop: '4rem'
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem'
            }}>
                <div>
                    <h3 className="gradient-text" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>SmartShop</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        © {new Date().getFullYear()} SmartShop Inc. Premium Electronics & Peripherals.
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '2rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Company</span>
                        <a href="#" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>About Us</a>
                        <a href="#" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Careers</a>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Support</span>
                        <a href="#" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Help Center</a>
                        <a href="#" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Contact</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
