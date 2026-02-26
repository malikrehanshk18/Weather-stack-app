import React, { useState } from 'react';
import { weatherService } from '../services/api';
import { Search, History as HistoryIcon, X } from 'lucide-react';

const HistoryView = ({ query, units }) => {
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [historyData, setHistoryData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchHistory = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await weatherService.getHistorical(query, date, units);
            if (data.error) {
                setError(data.error.info);
            } else {
                setHistoryData(data);
            }
        } catch (err) {
            setError('Failed to fetch historical data.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Historical Intel</h2>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Select Date</label>
                        <input
                            type="date"
                            className="search-input"
                            style={{ width: '100%', colorScheme: 'dark' }}
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-primary" onClick={fetchHistory} style={{ height: '50px' }}>
                        <Search size={18} />
                        Fetch Records
                    </button>
                </div>
            </div>

            {loading && (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
                    <div className="loader"></div>
                </div>
            )}

            {error && (
                <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#f87171', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <X size={16} />
                        <span>{error}</span>
                    </div>
                </div>
            )}

            {historyData && historyData.historical && (
                <div className="glass-card animate-fade-in" style={{ padding: '2.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <div>
                            <span className="badge">Weather Log: {date}</span>
                            <h3 style={{ fontSize: '1.75rem', marginTop: '0.5rem' }}>{historyData.location.name} Archive</h3>
                        </div>
                        <HistoryIcon size={40} style={{ opacity: 0.1 }} />
                    </div>

                    <div className="grid-dashboard">
                        {Object.entries(historyData.historical).map(([d, val]) => (
                            <React.Fragment key={d}>
                                <div className="glass-card" style={{ padding: '1.5rem' }}>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Avg Temperature</p>
                                    <p style={{ fontSize: '2rem', fontWeight: 600 }}>{val.avgtemp}°</p>
                                </div>
                                <div className="glass-card" style={{ padding: '1.5rem' }}>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Conditions</p>
                                    <p style={{ fontSize: '1.25rem', fontWeight: 500 }}>{val.hourly?.[0]?.weather_descriptions?.[0] || 'Clear'}</p>
                                </div>
                                <div className="glass-card" style={{ padding: '1.5rem' }}>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Sun Exposure</p>
                                    <p style={{ fontSize: '1.25rem', fontWeight: 500 }}>{val.sunhour} Hours</p>
                                </div>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default HistoryView;
