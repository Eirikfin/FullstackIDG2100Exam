// styling of component taken from a previous assignment in IDG2001 
import { useState } from 'react';
import styles from './SearchBar.module.scss';

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSearch = (e) => {
        setQuery(e.target.value);
    }

    // make it possible to search on enter
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
          onSearch(query);
        }
    }

    return (
        <div role="search" className={styles.cont}>
            <label htmlFor="search_bar" className={styles.label}>
                <svg className={styles.icon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" />
                </svg>
                <input 
                    type="search" 
                    id="search_bar" 
                    placeholder="Search by username or email" 
                    className={styles.input} 
                    value={query} 
                    onChange={handleSearch}
                    onKeyDown={handleKeyDown}
                />
            </label>
        </div>
    )
}
export default SearchBar;