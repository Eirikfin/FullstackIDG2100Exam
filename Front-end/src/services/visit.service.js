const baseUrl = import.meta.env.VITE_API_URL;

const getWeeklyVisitors = async () => {
    const response = await fetch(`${baseUrl}/api/v1/visit`, {
        credentials: 'include'
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Failed to get visitors count.');
    }

    return await response.json();
};

const trackVisit = async () => {
    const response = await fetch(`${baseUrl}/api/v1/visit/new`, {
        method: 'POST',
        credentials: 'include'
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Failed to track visit.');
    }

    return await response.json();
};

const visitService = {
    trackVisit,
    getWeeklyVisitors
};

export default visitService;
