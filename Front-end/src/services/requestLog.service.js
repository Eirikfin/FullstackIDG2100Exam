const baseUrl = import.meta.env.VITE_API_URL;

const getRequestMetrics = async (accessToken) => {
    const url = `${baseUrl}/api/v1/request-log`;

    const response = await fetch(url, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to get request metrics.');
    }

    return await response.json();
};

const requestLogService = {
    getRequestMetrics
}

export default requestLogService;
