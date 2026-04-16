
import React, { createContext, useState, useContext } from 'react';

    // Create ThemeContext
    const ThemeContext = createContext();

    // ThemeProvider component
    export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light'); // default to light

    const toggleTheme = () => {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    const value = { theme, toggleTheme };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
        );
    }

    // Custom hook for convenience
    export function useTheme() {
        const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
        return context;
}