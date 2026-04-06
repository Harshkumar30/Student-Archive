import React from 'react';
import { Search } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
    return (
        <section className="hero-section">
            <div className="hero-overlay"></div>
            
            <div className="hero-content">
                <div className="hero-badge">
                    <span className="hero-badge-text">
                        2026 Student Archive
                    </span>
                </div>
                
                <h1 className="hero-title">
                    The Archive of <br />
                    <span style={{ color: '#e5c279' }}>Academic Excellence</span>
                </h1>
                
                <p className="hero-subtitle">
                    A curated gallery celebrating the brightest minds of the current semester. Browse, archive, and explore the future leaders of our academic community.
                </p>
                
                <div className="hero-buttons">
                    <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 2rem', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'bold' }} onClick={() => window.scrollTo({ top: 500, behavior: 'smooth' })}>
                        Browse Full Catalog
                    </button>
                    <div className="hero-search">
                        <input 
                            type="text" 
                            placeholder="Search records..." 
                            className="hero-search-input" 
                        />
                        <Search size={18} className="hero-search-icon" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
