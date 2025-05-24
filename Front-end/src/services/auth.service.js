const baseUrl = import.meta.env.VITE_API_URL;

const deleteSession = async () => {
    const url = `${baseUrl}/api/v1/auth/logout`;

    try {
        const response = await fetch(url, {
            method: 'DELETE',
            credentials: 'include'
        });

        if (!response.ok) throw new Error('Failed to logout.');
        return { message: 'Logged out' };
    } catch (err) {
        console.error(err);
        return { message: 'Error logging out. Please try again.' };
    }
}

const authService = {
    deleteSession
}

export default authService;
