const baseUrl = import.meta.env.VITE_API_URL;

const getUsers = async () => {
    const url = `${baseUrl}/api/v1/user`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            credentials: 'include'
        });

        if (!response.ok) throw new Error('Failed to get quizzes.');
        return await response.json();
    } catch (err) {
        console.error(err);
        return { message: 'Error getting quizzes. Please try again.' };
    }
}

const deleteUser = async (userId, accessToken) => {
    const url = `${baseUrl}/api/v1/user/${userId}`;
    try {
        const response = await fetch(url, {
            method: 'DELETE',
            headers: {
                authorization: `Bearer ${accessToken}`
            }
        });

        if (!response.ok) throw new Error('Failed to delete user.');
        return;
    } catch (err) {
        console.error(err);
        return { message: 'Error deleting user. Please try again.' };
    }
}

const approveUser = async (userId, accessToken) => {
    const url = `${baseUrl}/api/v1/user/${userId}/promote`;
    try {
        const response = await fetch(url, {
            method: 'PATCH',
            headers: {
                authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                role: 'researcher'
            }),
        });

        if (!response.ok) throw new Error('Failed to promote user.');
        return await response.json();
    } catch (err) {
        console.error(err);
        return { message: 'Error promoting user. Please try again.' };
    }
}

// for banning and unbanning users (for 'admin' roles)
const banUser = async (userId, bool, accessToken) => {
    const url = `${baseUrl}/api/v1/user/${userId}/ban`;
    try {
        const response = await fetch(url, {
            method: 'PATCH',
            headers: {
                authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ banned: bool })
        });

        if (!response.ok) throw new Error('Failed to (un)ban user.');
        return await response.json();
    } catch (err) {
        console.error(err);
        return { message: 'Error (un)banning user. Please try again.' };
    }
}

const userService = {
    getUsers,
    deleteUser,
    approveUser,
    banUser
}

export default userService;
