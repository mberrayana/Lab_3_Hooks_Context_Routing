
import React, { useState } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function TitleCounter() {
    const [count, setCount] = useState(0);
    useDocumentTitle(`Count: ${count}`);

    return (
        <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(c => c + 1)}>+</button>
        <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}