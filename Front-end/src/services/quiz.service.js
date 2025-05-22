const baseUrl = import.meta.env.VITE_API_URL;

const getQuizzes = async () => {
    const url = `${baseUrl}/api/v1/quiz`;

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

const getQuizzesCount = async () => {
    const url = `${baseUrl}/api/v1/quiz/count`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            credentials: 'include'
        });
        if (!response.ok) throw new Error('Failed to get count of quizzes.');
        return await response.json();
    } catch (err) {
        console.error(err);
        return { message: 'Error to get count of quizzes. Please try again.' };
    }
}

const quizService = {
    getQuizzes,
    getQuizzesCount
}

export default quizService;
