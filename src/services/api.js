import axios from 'axios';

const API_KEY = 'f852a3b4f68099ae7237e210ab5f231b';
const BASE_URL = 'http://api.weatherstack.com';

const api = axios.create({
    baseURL: BASE_URL,
    params: {
        access_key: API_KEY,
    },
});

export const weatherService = {
    getCurrent: async (query, units = 'm') => {
        try {
            const response = await api.get('/current', {
                params: { query, units },
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching current weather:', error);
            throw error;
        }
    },

    getHistorical: async (query, date, units = 'm') => {
        try {
            const response = await api.get('/historical', {
                params: { query, historical_date: date, units },
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching historical weather:', error);
            throw error;
        }
    },

    getForecast: async (query, days = 7, units = 'm') => {
        try {
            const response = await api.get('/forecast', {
                params: { query, forecast_days: days, units },
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching forecast:', error);
            throw error;
        }
    },

    getMarine: async (query, units = 'm') => {
        try {
            const response = await api.get('/forecast', {
                params: { query, marine: 1, units },
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching marine weather:', error);
            throw error;
        }
    },

    searchLocations: async (query) => {
        try {
            const response = await api.get('/autocomplete', {
                params: { query },
            });
            return response.data;
        } catch (error) {
            console.error('Error searching locations:', error);
            throw error;
        }
    }
};
