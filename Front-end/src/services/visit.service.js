const baseUrl = import.meta.env.VITE_API_URL;

const getWeeklyVisitors = async () => {
    const url = `${baseUrl}/api/v1/visit`;

    try {
        const response = await fetch(url, {
            credentials: 'include'
        });

        if (!response.ok) throw new Error('Failed to get visitors count.');
        return await response.json();
    } catch (err) {
        console.error(err);
        return { message: 'Error getting visitors count. Please try again.' };
    }
}

const trackVisit = async () => {
    const url = `${baseUrl}/api/v1/visit/new`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            credentials: 'include'
        });
        
        if (!response.ok) throw new Error('Failed to track visit.');
        return await response.json();
    } catch (err) {
        console.error(err);
        return { message: 'Error tracking visit. Please try again.' };
    }
}

const visitService = {
    trackVisit,
    getWeeklyVisitors
}

export default visitService;
