
import React from 'react';
import { useTheme } from './ThemeContext';

export default function ThemedCard({ children }) {
    const { theme } = useTheme();

    const cardStyle = {
        padding: '1rem',
        margin: '1rem',
        borderRadius: '8px',
        boxShadow:
        theme === 'light'
        ? '0 2px 5px rgba(0,0,0,0.1)'
        : '0 2px 5px rgba(255,255,255,0.1)',
        backgroundColor: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#000' : '#fff',
    };

    return <div style={cardStyle}>{children}</div>;
}