import React, { useState, useEffect } from 'react';
import { weatherService } from '../services/api';
import { Sun, Cloud } from 'lucide-react';

const ForecastView = ({ query, units }) => {
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchForecast = async () => {
            setLoading(true);
            try {
                const data = await weatherService.getForecast(query, 7, units);
                setForecast(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchForecast();
    }, [query, units]);

    if (loading) return null;

    const forecastDays = forecast?.forecast ? Object.entries(forecast.forecast) : [];

    if (forecastDays.length === 0) {
        return (
            <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
                <Cloud size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <h3>Forecast Unavailable</h3>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                    Your current API plan might not support extended forecasts.
                </p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Extended Forecast</h2>
                <p style={{ color: 'var(--text-muted)' }}>Weather predictions for the upcoming days</p>
            </div>

            <div className="forecast-grid">
                {forecastDays.map(([date, data], index) => (
                    <div key={date} className="glass-card forecast-card" style={{ animationDelay: `${index * 0.1}s` }}>
                        <p style={{ fontWeight: 600 }}>{new Date(date).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                        <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
                            <Sun size={32} color="#f59e0b" />
                        </div>
                        <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>{data.avgtemp}°</p>
                        <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                            <span>H: {data.maxtemp}°</span>
                            <span>L: {data.mintemp}°</span>
                        </div>
                        <div style={{ width: '100%', height: '1px', background: 'var(--glass-border)', margin: '0.5rem 0' }}></div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{data.astro.sunrise} / {data.astro.sunset}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ForecastView;
