const baseUrl = import.meta.env.VITE_API_URL;

const getQuizzes = async () => {
    const url = `${baseUrl}/api/v1/quizzes`;

    const response = await fetch(url, {
        method: 'GET',
        credentials: 'include'
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'Failed to get quizzes.');
    }

    return await response.json();
};

const deleteQuiz = async (accessToken, quizId) => {
    const url = `${baseUrl}/api/v1/quizzes/${quizId}`;

    const response = await fetch(url, {
    method: 'DELETE',
        headers: {
            Authorization: `Bearer ${accessToken}`,
        }
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'Failed to delete quiz.');
    }

    return { message: 'Quiz deleted successfully.'};
}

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
}

const getQuizzesCount = async () => {
    const url = `${baseUrl}/api/v1/quizzes/count`;

    const response = await fetch(url, {
        method: 'GET',
        credentials: 'include'
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'Failed to get count of quizzes.');
    }

    return await response.json();
};


const quizService = {
    getQuizzes,
    deleteQuiz,
    getOwnQuizzes,
    getQuizzesCount
}

export default quizService;
