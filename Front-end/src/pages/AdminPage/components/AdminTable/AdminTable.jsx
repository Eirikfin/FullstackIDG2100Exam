import { useEffect, useState, useMemo } from "react";
import { useAuth } from '@/hooks/useAuth';
import { userService } from '@/services';
import SearchBar from "@/components/SearchBar/SearchBar";
import SortArrow from "../SortArrow/SortArrow";
import Button from "@/components/Button/Button";
import LoadingSpinner from '@/components/LoadingSpinner';
import styles from "./AdminTable.module.scss";
import clsx from 'clsx';

const AdminTable = ({ accessToken }) => {
    const { user: currentUser } = useAuth();

    const [users, setUsers] = useState([]);
    const [sortConfig, setSortConfig] = useState({ key: null, order: 'asc' });
    const [searchQuery, setSearchQuery] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const limit = 5;

    const loadUsers = async () => {
        try {
            setLoading(true);
            const res = await userService.getUsers(accessToken, page, limit, searchQuery);
            setUsers(res.data);
            setTotalPages(res.totalPages);
        } catch (err) {
            console.error("Error loading users:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, [page, searchQuery]);

    const filteredUsers = useMemo(() => {
        return users.map(user => {
            let status = 'active';
            if (user.isBanned) status = 'suspended';
            else if (user.role === 'visitor') status = 'inactive';
            return { ...user, status };
        });
    }, [users]);

    const sortedUsers = useMemo(() => {
        if (!sortConfig.key) return filteredUsers;
        return [...filteredUsers].sort((a, b) => {
            const aVal = a[sortConfig.key]?.toString().toLowerCase() || '';
            const bVal = b[sortConfig.key]?.toString().toLowerCase() || '';
            if (aVal < bVal) return sortConfig.order === 'asc' ? -1 : 1;
            if (aVal > bVal) return sortConfig.order === 'asc' ? 1 : -1;
            return 0;
        });
    }, [filteredUsers, sortConfig]);

    const requestSort = (key) => {
        let order = 'asc';
        if (sortConfig.key === key && sortConfig.order === 'asc') {
            order = 'desc';
        }
        setSortConfig({ key, order });
    };

    const handleSearch = (query) => {
        setSearchQuery(query.toLowerCase());
        setPage(1);
    };

    const handleAccept = async (userId) => {
        await userService.approveUser(userId, accessToken);
        loadUsers();
    };

    const handleBan = async (userId, bool) => {
        await userService.banUser(userId, bool, accessToken);
        loadUsers();
    };

    const handleDelete = async (userId) => {
        if (window.confirm(`Delete user “${userId}”? This cannot be undone.`)) {
            await userService.deleteUser(userId, accessToken);
            loadUsers();
        }
    };

    if (loading) return <LoadingSpinner />

    return (
        <section>
            <SearchBar onSearch={handleSearch} />
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th className={styles.th} onClick={() => requestSort('username')}>Username <SortArrow order={sortConfig.key === 'username' ? sortConfig.order : null} /></th>
                        <th className={styles.th} onClick={() => requestSort('email')}>Email <SortArrow order={sortConfig.key === 'email' ? sortConfig.order : null} /></th>
                        <th className={styles.th} onClick={() => requestSort('role')}>Role <SortArrow order={sortConfig.key === 'role' ? sortConfig.order : null} /></th>
                        <th className={styles.th} onClick={() => requestSort('status')}>Status <SortArrow order={sortConfig.key === 'status' ? sortConfig.order : null} /></th>
                        <th className={styles.th}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {sortedUsers.map((user) => (
                        <tr key={user._id}>
                            <td className={styles.label}>{user.username}</td>
                            <td className={styles.label}>{user.email}</td>
                            <td className={styles.label}>{user.role}</td>
                            <td>
                                <span className={styles.status}>
                                    <span
                                        className={clsx(
                                            styles.dot,
                                            user.status === 'suspended'
                                                ? styles.red
                                                : user.status === 'inactive'
                                                    ? styles.yellow
                                                    : styles.green
                                        )}
                                    ></span>
                                    {user.status}
                                </span>
                            </td>
                            <td className={clsx(styles.buttons, styles.label)}>
                                <button
                                    onClick={() => handleAccept(user._id)}
                                    className={clsx(styles.button, styles.green)}
                                    disabled={user.role === 'researcher' || user.role === 'admin'}
                                >
                                    Approve
                                </button>
                                {user.isBanned ? (
                                    <button
                                        onClick={() => handleBan(user._id, false)}
                                        className={clsx(styles.button, styles.red)}
                                        disabled={user.role === 'admin'}
                                    >
                                        Unban
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => handleBan(user._id, true)}
                                        className={clsx(styles.button, styles.red)}
                                        disabled={user.role === 'admin'}
                                    >
                                        Ban
                                    </button>
                                )}
                                <button
                                      onClick={() => {
                                        if (window.confirm(`Delete user “${user.username}”? This cannot be undone.`)) {
                                            handleDelete(user._id);
                                        }
                                      }}
                                    className={clsx(styles.button, styles.red__dark)}
                                    disabled={user.role === 'admin'}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className={styles.pagination}>
                <Button disabled={page === 1} onClick={() => setPage(p => p - 1)} title="prev" style="square" size="small" />
                <span>Page {page} of {totalPages}</span>
                <Button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} title="next" style="square" size="small" variant="border" />
            </div>
        </section>
    );
};

export default AdminTable;
