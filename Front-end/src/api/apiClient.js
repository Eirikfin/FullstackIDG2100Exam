import axios from 'axios';
import { useAuth } from '../hooks/useAuth';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
});

export function useApi() {
    const { getAccessToken, setAccessToken } = useAuth();


    api.interceptors.request.use((config) => {
        const token = getAccessToken();
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    });

    api.interceptors.response.use(
        res => res,
        async (err) => {
            const originalReq = err.config;
            if (err.response?.status === 401 &&
                !originalReq._retry
            ) {
                originalReq._retry = true;
                const { data } = await api.post('/api/v1/auth/refresh');
                setAccessToken(data.accessToken);
                originalReq.headers.Authorization = `Bearer ${data.accessToken}`;
                return api(originalReq);
            }
            return Promise.reject(err);
        }
    );

    return api;
}

export async function login({ username, password }) {
    const { data } = await api.post('/api/v1/auth/login', { username, password });
    return data;
}

export async function fetchProtected() {
    const { data } = await api.get('/api/v1/auth/protected');
    return data;
}

