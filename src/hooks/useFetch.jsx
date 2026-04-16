
import { useState, useEffect } from 'react';

export function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!url) return;

        let isMounted = true;
        setLoading(true);
        setError(null);

        fetch(url)
        .then(response => {
        if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
    }
        return response.json();
    })
    .then(json => {
    if (isMounted) {
        setData(json);
    }
    })
    .catch(err => {
    if (isMounted) {
        setError(err.message || 'Unknown error');
    }
    })
    .finally(() => {
    if (isMounted) {
        setLoading(false);
    }
    });

    // Cleanup
    return () => {
        isMounted = false;
    };
    }, [url]);

    return { data, loading, error };
}