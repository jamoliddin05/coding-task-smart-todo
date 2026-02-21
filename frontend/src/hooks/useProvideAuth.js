import { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../api';

export const useProvideAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const logout = async () => {
        try {
            const refreshToken = localStorage.getItem('refreshToken');
            if (refreshToken) {
                await api.post('/auth/logout', { refreshToken });
            }
        } catch (e) {
            console.error(e);
        } finally {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            setUser(null);
        }
    };

    useEffect(() => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setUser({ id: decoded.id });
            } catch (e) {
                logout();
            }
        }

        const handleAuthExpired = () => {
            setUser(null);
        };

        window.addEventListener('auth-expired', handleAuthExpired);
        setLoading(false);

        return () => window.removeEventListener('auth-expired', handleAuthExpired);
    }, []);

    const login = async (email, password) => {
        const res = await api.post('/auth/login', { email, password });
        localStorage.setItem('accessToken', res.data.accessToken);
        localStorage.setItem('refreshToken', res.data.refreshToken);
        setUser(res.data.user);
    };

    const register = async (email, password) => {
        const res = await api.post('/auth/register', { email, password });
        localStorage.setItem('accessToken', res.data.accessToken);
        localStorage.setItem('refreshToken', res.data.refreshToken);
        setUser(res.data.user);
    };

    return { user, loading, login, register, logout };
};
 