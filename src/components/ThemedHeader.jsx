
import React from 'react';
import { useTheme } from './ThemeContext';

export default function ThemedHeader() {
const { theme } = useTheme();

const headerStyle = {
padding: '1rem',
color: theme === 'light' ? '#333' : '#ddd',
backgroundColor: theme === 'light' ? '#eee' : '#222',
};

return <header style={headerStyle}>This is the themed header</header>;
}
