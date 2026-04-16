
import React from 'react';
import { useToggle } from '../hooks/useToggle';

export function ToggleText() {
    const [show, toggleShow] = useToggle(false);
    return (
        <div>
        <button onClick={toggleShow}>
        {show ? 'Hide' : 'Show'} Text
        </button>
        {show && <p>This is some toggleable text.</p>}
        </div>
    );
}