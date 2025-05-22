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
        return { message: 'Error to get quizzes. Please try again.' };
    }
}

const userService = {
    getUsers,
}

export default userService;
