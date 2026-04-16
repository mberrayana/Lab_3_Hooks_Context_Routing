
import React from 'react';
import { useFetch } from '../hooks/useFetch';

export function PostList() {
    const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts?_limit=5');

    if (loading) return <p>Loading posts...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <ul>
        {posts.map(post => (
        <li key={post.id}>
        <strong>{post.title}</strong><br />
        {post.body}
        </li>
        ))}
        </ul>
    );
}