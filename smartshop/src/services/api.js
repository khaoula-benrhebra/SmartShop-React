import axios from 'axios';

const api = axios.create({
    baseURL: '',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const { response } = error;
        if (response) {
            console.error(`API Error: ${response.status} - ${response.data.message || error.message}`);
        }
        return Promise.reject(error);
    }
);

export default api;
