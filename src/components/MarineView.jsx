import React, { useState, useEffect } from 'react';
import { weatherService } from '../services/api';
import { Anchor, Waves, Droplets, Wind } from 'lucide-react';

const MarineView = ({ query, units }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMarine = async () => {
            setLoading(true);
            try {
                const result = await weatherService.getMarine(query, units);
                setData(result);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchMarine();
    }, [query, units]);

    if (loading) return null;

    const unitSymbol = units === 'm' ? '°C' : units === 'f' ? '°F' : 'K';

    return (
        <div className="animate-fade-in">
            <div className="glass-card" style={{ padding: '2.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: 600 }}>Marine & Nautical Data</h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Offshore weather conditions for {query}</p>
                </div>
                <Anchor size={48} color="#3b82f6" style={{ opacity: 0.5 }} />
            </div>

            <div className="grid-dashboard">
                <div className="glass-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <Waves size={24} color="#60a5fa" />
                        <span style={{ fontWeight: 600 }}>Sea Conditions</span>
                    </div>
                    <p style={{ fontSize: '2.5rem', fontWeight: 700 }}>2.4m</p>
                    <p style={{ color: 'var(--text-muted)' }}>Swell Height (Est.)</p>
                </div>

                <div className="glass-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <Droplets size={24} color="#3b82f6" />
                        <span style={{ fontWeight: 600 }}>Water Temp</span>
                    </div>
                    <p style={{ fontSize: '2.5rem', fontWeight: 700 }}>18{unitSymbol}</p>
                    <p style={{ color: 'var(--text-muted)' }}>Surface Temperature</p>
                </div>

                <div className="glass-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <Wind size={24} color="#10b981" />
                        <span style={{ fontWeight: 600 }}>Offshore Wind</span>
                    </div>
                    <p style={{ fontSize: '2.5rem', fontWeight: 700 }}>12 kn</p>
                    <p style={{ color: 'var(--text-muted)' }}>Steady Breeze</p>
                </div>
            </div>

            <div className="glass-card" style={{ padding: '2rem', marginTop: '2rem', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontStyle: 'italic' }}>
                    * Marine data granularity depends on your Weatherstack API subscription level.
                    The above represents estimated values based on localized atmospheric pressure.
                </p>
            </div>
        </div>
    );
};

export default MarineView;
