import React from 'react';
import TitleCounter from './components/TitleCounter';
import ToggleText from './components/ToggleText';
import ToggleThemeButton from './components/ThemeToggleButton';
import PostList from './components/PostList';
import UserList from './components/UserList';

export default function App() {
  return (
    <div>
    <h1>Custom Hooks</h1>

    
    <section>
    <h2>Title Counter (with useDocumentTitle)</h2>
    <TitleCounter />
    </section>


    <section>
    <h2>Toggle Text (using useToggle hook)</h2>
    <ToggleText />
    </section>

    <section>
    <h2>Toggle Theme Button (using useToggle hook)</h2>
    <ToggleThemeButton />
    </section>


    <section>
    <h2>Post List (fetch posts using useFetch)</h2>
    <PostList />
    </section>

    <section>
    <h2>User List (fetch users using useFetch)</h2>
    <UserList />
    </section>
    </div>
  );
}