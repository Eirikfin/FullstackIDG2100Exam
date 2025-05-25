const baseUrl = import.meta.env.VITE_API_URL;

const getRequestMetrics = async (accessToken) => {
    const url = `${baseUrl}/api/v1/request-log`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                authorization: `Bearer ${accessToken}`
            }
        });

        if (!response.ok) throw new Error('Failed to get request metrics.');
        return await response.json();
    } catch (err) {
        console.error(err);
        return { message: 'Error to get request metrics. Please try again.' };
    }
}

const requestLogService = {
    getRequestMetrics
}

export default requestLogService;
