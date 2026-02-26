import React, { useState } from 'react';
import { MapPin, Star, Trash2, Plus, ArrowUpRight } from 'lucide-react';

const LocationsView = () => {
    const [savedLocations, setSavedLocations] = useState([
        { name: 'Tokyo', country: 'Japan', temp: 19, condition: 'Sunny' },
        { name: 'London', country: 'UK', temp: 12, condition: 'Cloudy' },
        { name: 'Paris', country: 'France', temp: 15, condition: 'Rain' },
        { name: 'Dubai', country: 'UAE', temp: 32, condition: 'Clear' },
    ]);

    return (
        <div className="animate-fade-in">
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Global Locations</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Manage and track your preferred cities</p>
                </div>
                <button className="btn btn-primary">
                    <Plus size={18} />
                    Add Location
                </button>
            </div>

            <div className="grid-dashboard">
                {savedLocations.map((loc, index) => (
                    <div key={index} className="glass-card" style={{ padding: '1.5rem', animationDelay: `${index * 0.1}s` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <MapPin size={16} color="var(--primary)" />
                                    <span style={{ fontWeight: 600 }}>{loc.name}</span>
                                </div>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{loc.country}</p>
                            </div>
                            <Star size={18} color="#f59e0b" fill="#f59e0b" style={{ opacity: 0.8 }} />
                        </div>

                        <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <p style={{ fontSize: '1.75rem', fontWeight: 700 }}>{loc.temp}°</p>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{loc.condition}</p>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <div className="btn" style={{ padding: '0.5rem', background: 'var(--glass-bg)' }}>
                                    <ArrowUpRight size={16} />
                                </div>
                                <div className="btn" style={{ padding: '0.5rem', background: 'rgba(239, 68, 68, 0.1)' }}>
                                    <Trash2 size={16} color="#f87171" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                <div className="glass-card" style={{
                    padding: '2rem',
                    border: '2px dashed var(--glass-border)',
                    background: 'transparent',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    gap: '1rem'
                }}>
                    <div style={{ padding: '1rem', background: 'var(--glass-bg)', borderRadius: '50%' }}>
                        <Plus size={24} color="var(--text-muted)" />
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Track New City</p>
                </div>
            </div>
        </div>
    );
};

export default LocationsView;
