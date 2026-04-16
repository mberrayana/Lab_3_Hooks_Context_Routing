
import React from 'react';
import useFetch from '../hooks/useFetch';

export default function UserList() {
    // Example API endpoint for users
    const { data: users, loading, error } = useFetch(
        'https://jsonplaceholder.typicode.com/users'
    );

    if (loading) return <p>Loading users...</p>;
    if (error) return <p>Error loading users: {error.message}</p>;

    return (
        <div>
            <h3>User List</h3>
            <ul>
            {users && users.length > 0 ? (
                users.map(user => (
            <li key={user.id}>
                {user.name} ({user.email})
            </li>
            ))
            ) : (
                <p>No users found.</p>
            )}
            </ul>
        </div>
    );
}