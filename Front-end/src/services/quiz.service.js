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

const updateQuizStatus = async (accessToken, quizId, status) => {
    const url = `${baseUrl}/api/v1/quizzes/${quizId}/status`;
    console.log(status);
    const response = await fetch(url, {
        method: 'PATCH',
        headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'Failed to update status of quiz.');
    }

    return await response.json();
}

const getQuizzesCount = async (accessToken) => {
    const url = `${baseUrl}/api/v1/quizzes/count`;

    const response = await fetch(url, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${accessToken}`
        },
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'Failed to get count of quizzes.');
    }

    return await response.json();
};

const getQuizResponses = async (accessToken, quizId, filters = {}) => {
    const queryParams = new URLSearchParams();

    // add filters only if present
    if (filters.status) queryParams.set('status', filters.status);
    if (filters.gender) queryParams.set('gender', filters.gender);
    if (filters.ageGroup) queryParams.set('ageGroup', filters.ageGroup);
    if (filters.aiFamiliarity) queryParams.set('aiFamiliarity', filters.aiFamiliarity);

    const qs = queryParams.toString();
    const url = `${baseUrl}/api/v1/quizzes/${quizId}/responses${qs ? `?${qs}` : ''}`;

    const response = await fetch(url, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${accessToken}`
        },
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'Failed to get responses.');
    }

    return await response.json();
};

const quizService = {
    getQuizzes,
    deleteQuiz,
    getOwnQuizzes,
    updateQuizStatus,
    getQuizzesCount,
    getQuizResponses
}

export default quizService;
