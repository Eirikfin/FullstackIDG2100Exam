const baseUrl = import.meta.env.VITE_API_URL;

const deleteSession = async () => {
    const url = `${baseUrl}/api/v1/auth/logout`;

    const response = await fetch(url, {
        method: 'DELETE',
        credentials: 'include',
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to logout.');
    }

    return { message: 'Logged out' };
};

const authService = {
    deleteSession
}

export default authService;
