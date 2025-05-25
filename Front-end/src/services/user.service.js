const baseUrl = import.meta.env.VITE_API_URL;

const getUsers = async () => {
    const response = await fetch(`${baseUrl}/api/v1/user`, {
        method: 'GET',
        credentials: 'include',
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to get users.');
    }

    return await response.json();
};

const getOwnQuizzes = async (accessToken) => {
    const url = `${baseUrl}/api/v1/user/me/quizzes`;

    const response = await fetch(url, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'Failed to get own quizzes.');
    }

    return await response.json();
};

const deleteUser = async (userId, accessToken) => {
    const response = await fetch(`${baseUrl}/api/v1/user/${userId}`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to delete user.');
    }
};

const approveUser = async (userId, accessToken) => {
    const response = await fetch(`${baseUrl}/api/v1/user/${userId}/promote`, {
        method: 'PATCH',
        headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ role: 'researcher' }),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to promote user.');
    }

    return await response.json();
};

// for banning and unbanning users (for 'admin' roles)
const banUser = async (userId, isBanned, accessToken) => {
    const response = await fetch(`${baseUrl}/api/v1/user/${userId}/ban`, {
        method: 'PATCH',
        headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ banned: isBanned }),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to (un)ban user.');
    }

    return await response.json();
};

const userService = {
    getUsers,
    getOwnQuizzes,
    deleteUser,
    approveUser,
    banUser
}

export default userService;
