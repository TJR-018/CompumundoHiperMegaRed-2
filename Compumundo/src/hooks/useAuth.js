import { useState, useEffect } from 'react';

export const useAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const auth = localStorage.getItem('auth');
        const userRole = localStorage.getItem('userRole');
        const username = localStorage.getItem('username');
        
        if (auth === 'true' && userRole) {
            setUser({
                username: username || '',
                role: userRole
            });
        }
        setLoading(false);
    }, []);

    const login = (username, password) => {
        if (password === "123456" && username === "usuario123") {
            const userData = { username, role: 'user' };
            setUser(userData);
            localStorage.setItem('auth', 'true');
            localStorage.setItem('userRole', 'user');
            localStorage.setItem('username', username);
            return userData;
        } else if (password === "admin123" && username === "admin") {
            const userData = { username, role: 'admin' };
            setUser(userData);
            localStorage.setItem('auth', 'true');
            localStorage.setItem('userRole', 'admin');
            localStorage.setItem('username', username);
            return userData;
        }
        return null;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('auth');
        localStorage.removeItem('userRole');
        localStorage.removeItem('username');
    };

    return { user, login, logout, loading };
};