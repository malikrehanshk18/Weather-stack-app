import React, { useState, useEffect, useRef } from 'react';
import {
  Cloud,
  Search,
  MapPin,
  Calendar,
  Compass,
  Anchor,
  LayoutDashboard,
  Navigation,
  Wind,
  Droplets,
  Thermometer,
  Sun,
  X,
  Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { weatherService } from './services/api';
import Dashboard from './components/Dashboard';
import ForecastView from './components/ForecastView';
import HistoryView from './components/HistoryView';
import MarineView from './components/MarineView';
import LocationsView from './components/LocationsView';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('New York');
  const [units, setUnits] = useState('m'); // m = metric, f = fahrenheit, s = scientific
  const [suggestions, setSuggestions] = useState([]);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef(null);

  const fetchData = async (query, unitType = units) => {
    setLoading(true);
    setError(null);
    setShowSuggestions(false);
    try {
      const data = await weatherService.getCurrent(query, unitType);
      if (data.error) {
        setError(data.error.info);
      } else {
        setWeatherData(data);
      }
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(searchQuery);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = async (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.length > 2) {
      try {
        const result = await weatherService.searchLocations(value);
        if (result && result.results) {
          setSuggestions(result.results);
          setShowSuggestions(true);
        }
      } catch (err) {
        console.error('Autocomplete error:', err);
      }
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchData(searchQuery);
  };

  const selectSuggestion = (suggestion) => {
    const query = `${suggestion.name}, ${suggestion.region ? suggestion.region + ', ' : ''}${suggestion.country}`;
    setSearchQuery(query);
    setSuggestions([]);
    setShowSuggestions(false);
    fetchData(query);
  };

  const toggleUnits = () => {
    const nextUnit = units === 'm' ? 'f' : units === 'f' ? 's' : 'm';
    setUnits(nextUnit);
    fetchData(searchQuery, nextUnit);
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'forecast', label: 'Forecast', icon: Navigation },
    { id: 'history', label: 'History', icon: Calendar },
    { id: 'marine', label: 'Marine', icon: Anchor },
    { id: 'locations', label: 'Locations', icon: MapPin },
  ];

  const unitLabel = units === 'm' ? 'Metric (°C)' : units === 'f' ? 'Imperial (°F)' : 'Scientific (K)';

  return (
    <>
      <aside className="sidebar glass">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
            padding: '0.5rem',
            borderRadius: '10px'
          }}>
            <Cloud color="white" size={24} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.5px' }}>SkyGlass</h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          {navItems.map((item) => (
            <div
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <item.icon size={20} />
              <span style={{ fontWeight: 500 }}>{item.label}</span>
            </div>
          ))}
        </nav>

        <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '15px', cursor: 'pointer' }} onClick={toggleUnits}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <Settings size={16} color="var(--text-muted)" />
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Preference</p>
          </div>
          <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{unitLabel}</span>
        </div>

        <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '15px' }}>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Weather Intel</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10b981' }}></div>
            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>API Connected</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2.5rem'
        }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>
              {activeTab === 'dashboard' ? 'Weather Overview' :
                activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h1>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Real-time insights for {weatherData?.location?.name || searchQuery}
            </p>
          </div>

          <div style={{ position: 'relative' }} ref={suggestionRef}>
            <form onSubmit={handleSearch} className="search-container" style={{ width: '450px', marginBottom: 0 }}>
              <input
                type="text"
                className="search-input"
                placeholder="Search world, states, districts, villages..."
                value={searchQuery}
                onChange={handleInputChange}
                onFocus={() => searchQuery.length > 2 && suggestions.length > 0 && setShowSuggestions(true)}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '0 1.5rem' }}>
                <Search size={18} />
              </button>
            </form>

            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="suggestions-dropdown glass"
                >
                  {suggestions.map((s, i) => (
                    <div
                      key={i}
                      className="suggestion-item"
                      onClick={() => selectSuggestion(s)}
                    >
                      <MapPin size={14} color="var(--primary)" />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{s.name}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {s.region ? s.region + ', ' : ''}{s.country}
                        </p>
                      </div>
                      <div style={{ fontSize: '0.65rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)' }}>
                        PLACE
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        {error && (
          <div className="glass-card animate-fade-in" style={{ padding: '1.25rem', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#f87171', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ padding: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '50%' }}>
                  <X size={16} />
                </div>
                <span>{error}</span>
              </div>
              <X size={18} style={{ cursor: 'pointer', opacity: 0.5 }} onClick={() => setError(null)} />
            </div>
          </div>
        )}

        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '6rem' }}>
            <div className="loader"></div>
            <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontWeight: 500 }}>Fetching live satellite data...</p>
          </div>
        )}

        <AnimatePresence mode="wait">
          {!loading && (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'dashboard' && <Dashboard data={weatherData} loading={loading} units={units} />}
              {activeTab === 'forecast' && <ForecastView query={searchQuery} units={units} />}
              {activeTab === 'history' && <HistoryView query={searchQuery} units={units} />}
              {activeTab === 'marine' && <MarineView query={searchQuery} units={units} />}
              {activeTab === 'locations' && <LocationsView />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}

export default App;
