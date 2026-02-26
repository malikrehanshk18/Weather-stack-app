import React from 'react';
import { Wind, Droplets, Thermometer, Sun, Compass, Eye } from 'lucide-react';

const Dashboard = ({ data, loading, units }) => {
    if (loading) return null;
    if (!data || !data.current) return null;

    const { current, location } = data;
    const unitSymbol = units === 'm' ? '°C' : units === 'f' ? '°F' : 'K';
    const speedUnit = units === 'm' ? 'km/h' : units === 'f' ? 'mph' : 'km/h';

    const stats = [
        { label: 'Humidity', value: `${current.humidity}%`, icon: Droplets, color: '#3b82f6' },
        { label: 'Wind Speed', value: `${current.wind_speed} ${speedUnit}`, icon: Wind, color: '#10b981' },
        { label: 'Wind Dir', value: current.wind_dir, icon: Compass, color: '#f59e0b' },
        { label: 'UV Index', value: current.uv_index, icon: Sun, color: '#6366f1' },
        { label: 'Visibility', value: `${current.visibility} km`, icon: Eye, color: '#ec4899' },
        { label: 'Pressure', value: `${current.pressure} mb`, icon: Thermometer, color: '#8b5cf6' },
    ];

    return (
        <div className="grid-dashboard">
            <div className="glass-card animate-fade-in" style={{ gridColumn: 'span 2', padding: '2.5rem', display: 'flex', justifyContent: 'space-between' }}>
                <div>
                    <span className="badge">Current Weather</span>
                    <h2 style={{ fontSize: '2.5rem', marginTop: '1rem', fontWeight: 600 }}>{location.name}</h2>
                    <p style={{ color: 'var(--text-muted)' }}>{location.region}, {location.country}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '2rem' }}>
                        <img src={current.weather_icons[0]} alt="weather" style={{ width: 64, height: 64, borderRadius: '15px' }} />
                        <div>
                            <p style={{ fontSize: '1.25rem', fontWeight: 500 }}>{current.weather_descriptions[0]}</p>
                            <p style={{ color: 'var(--text-muted)' }}>Feels like {current.feelslike}{unitSymbol}</p>
                        </div>
                    </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <h1 className="temp-huge">{current.temperature}°</h1>
                    <p style={{ fontSize: '1.1rem', fontWeight: 500, color: 'var(--text-muted)' }}>{location.localtime.split(' ')[1]}</p>
                </div>
            </div>

            {stats.map((stat, index) => (
                <div key={index} className="glass-card animate-fade-in" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', animationDelay: `${index * 0.1}s` }}>
                    <div style={{ background: `${stat.color}15`, padding: '1rem', borderRadius: '15px' }}>
                        <stat.icon size={24} color={stat.color} />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{stat.label}</p>
                        <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>{stat.value}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Dashboard;
