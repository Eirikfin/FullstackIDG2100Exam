import { useEffect, useState, useMemo } from "react";
import { useAuth } from '@/hooks/useAuth';
import { userService } from '@/services';
import SearchBar from "@/components/SearchBar/SearchBar";
import SortArrow from "../SortArrow/SortArrow";
import styles from "./AdminTable.module.scss";
import clsx from 'clsx';

const AdminTable = ({ accessToken }) => {
    const { user: currentUser } = useAuth();

    const [users, setUsers] = useState([]);
    const [sortConfig, setSortConfig] = useState({ key: null, order: 'asc' });
    const [searchQuery, setSearchQuery] = useState('');

    // keep track of pagination
    const [currentPage, setCurrentPage] = useState(1);

    // max number of users entries per page
    const usersPerPage = 20;

    const loadUsers = async () => {
        try {
            const res = await userService.getUsers();
            setUsers(res.data);
        } catch (err) {
            console.error("Error loading users:", err);
        }
    };

    // set users and load users
    useEffect(() => {
        loadUsers();
    }, []);

    // reset to page 1 when searching
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery]);

    const filteredUsers = useMemo(() => {
        // loop through set users to add in a `status` field to make `status` sortable
        return users
            .map(user => {
                let status = 'active';
                if (user.isBanned) status = 'suspended';
                else if (user.role === 'visitor') status = 'inactive';
                return { ...user, status };
            })
            // when searching for either usename of email, do a non-sensitive search by using `toLowerCase()`
            .filter(user =>
                user.username !== currentUser.username &&
                (
                  user.username.toLowerCase().includes(searchQuery) ||
                  user.email.toLowerCase().includes(searchQuery)
                )
            );
    }, [users, currentUser.username, searchQuery]);

    // sort users by its respective field
    const sortedUsers = useMemo(() => {
        return [...filteredUsers].sort((a, b) => {
            let aValue = a[sortConfig.key];
            let bValue = b[sortConfig.key];

            if (sortConfig.key) {
                aValue = aValue?.toString().toLowerCase() || '';
                bValue = bValue?.toString().toLowerCase() || '';
            }

            if (aValue < bValue) return sortConfig.order === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.order === 'asc' ? 1 : -1;
            return 0;
        });
    }, [filteredUsers, sortConfig]);

    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = sortedUsers.slice(indexOfFirstUser, indexOfLastUser);
    const totalPages = Math.ceil(sortedUsers.length / usersPerPage);

    const requestSort = (key) => {
        let order = 'asc';

        if (sortConfig.key === key && sortConfig.order === 'asc') {
            order = 'desc';
        }

        setSortConfig({ key, order });
    };

    const handleSearch = (query) => {
        setSearchQuery(query.toLowerCase());
    };

    // promote user to role 'researcher'
    const handleAccept = async (userId) => {
        try {
            await userService.approveUser(userId, accessToken);
            loadUsers();
        } catch (err) {
            console.error(err);
        }
    };

    const handleBan = async (userId, bool) => {
        try {
            await userService.banUser(userId, bool, accessToken);
            loadUsers();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (userId) => {
        try {
            await userService.deleteUser(userId, accessToken);
            loadUsers();
        } catch (err) {
            console.error(err);
        }
    };
    

    return (
        <section>
            <SearchBar onSearch={handleSearch} />
            <table className={styles.table}>
                <thead>
                    <tr className="">
                        <th className={styles.th} onClick={() => requestSort('username')}>
                            Username
                            <SortArrow order={sortConfig == 'username' ? sortConfig.order : null} />
                        </th>
                        <th className={styles.th} onClick={() => requestSort('email')}>
                            Email
                            <SortArrow order={sortConfig.key === 'email' ? sortConfig.order : null} />
                        </th>
                        <th className={styles.th} onClick={() => requestSort('role')}>
                            Role
                            <SortArrow order={sortConfig.key === 'role' ? sortConfig.order : null} />
                        </th>
                        <th className={styles.th} onClick={() => requestSort('status')}>
                            Status
                            <SortArrow order={sortConfig.key === 'status' ? sortConfig.order : null} />
                        </th>
                        <th className={styles.th}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {currentUsers.map((user) => (
                        <tr key={user._id}>
                            <td className={styles.label}>{user.username}</td>
                            <td className={styles.label}>{user.email}</td>
                            <td className={styles.label}>{user.role}</td>
                            <td className={styles.label}>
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

            <div className={styles.nav}>
                <button
                    className={styles.arrow}
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className={styles.arrow__svg}><path d="M640-80 240-480l400-400 71 71-329 329 329 329-71 71Z"/></svg>
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                    <button
                        key={i + 1}
                        onClick={() => setCurrentPage(i + 1)}
                        className={clsx(
                            styles.number,
                            currentPage === i + 1 && styles.number__active
                        )}
                    >
                    {i + 1}
                    </button>
                ))}
                <button
                    className={styles.arrow}
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className={styles.arrow__svg}><path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z"/></svg>
                </button>
            </div>
        </section>
    );
};

export default AdminTable;
