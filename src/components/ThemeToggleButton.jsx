

import React from 'react';
import { useTheme } from './ThemeContext';

export default function ThemeToggleButton() {
    const { toggleTheme } = useTheme();

    return (
        <button onClick={toggleTheme} style={{ margin: '1rem' }}>
            Toggle Theme
        </button>
    );
}