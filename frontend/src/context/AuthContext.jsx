import { createContext } from 'react';
import { useProvideAuth } from '../hooks/useProvideAuth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const auth = useProvideAuth();

    if (auth.loading) return <div>Loading...</div>;

    return (
        <AuthContext.Provider value={auth}>
            {children}
        </AuthContext.Provider>
    );
};
 