import { useEffect, useState } from "react";
import { userService } from '@/services';
import styles from "./AdminTable.module.scss";
import clsx from 'clsx';

const AdminTable = () => {
  const [users, setUsers] = useState([]);

    const loadUsers = async () => {
        try {
            const res = await userService.getUsers();
            setUsers(res.data);
            console.log(res.data);
        } catch (err) {
            console.error("Error loading users:", err);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

  const handleAction = async (userId, action) => {
    try {
        await userService.updateUserStatus(userId, action);
        loadUsers();
    } catch (err) {
        console.error(`${action} failed`, err);
    }
  };

  return (
    <section>
        <table className={styles.table}>
            <thead>
                <tr className="border-b">
                    <th className={styles.th}>Name</th>
                    <th className={styles.th}>Email</th>
                    <th className={clsx(styles.th, styles.center)}>Role</th>
                    <th className={clsx(styles.th, styles.center)}>Actions</th>
                </tr>
            </thead>
            <tbody>
            {users && users.map((user) => (
                <tr key={user._id} className="border-b hover:bg-gray-50">
                    <td className={styles.label}>{user.username}</td>
                    <td className={styles.label}>{user.email}</td>
                    <td className={clsx(styles.label, styles.center)}>{user.role}</td>
                    <td className={clsx(styles.label, styles.center)}>
                        <button
                            onClick={() => handleAction(user._id, "approve")}
                            className="bg-green-500 text-white px-2 py-1 rounded"
                        >
                        Approve
                        </button>
                        <button
                            onClick={() => handleAction(user._id, "reject")}
                            className="bg-yellow-500 text-white px-2 py-1 rounded"
                        >
                        Reject
                        </button>
                        <button
                            onClick={() => handleAction(user._id, "ban")}
                            className="bg-red-600 text-white px-2 py-1 rounded"
                        >
                        Ban
                        </button>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    </section>
  );
};

export default AdminTable;
