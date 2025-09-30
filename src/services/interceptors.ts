import axios from "axios";
import { TokenStorage } from "./tokenStorage";

export const API_BASE = "http://localhost:8000";
export const STREAK = `${API_BASE}/streak`;
export const JWT_CREATE = `${API_BASE}/api/token/`;
export const JWT_REFRESH = `${API_BASE}/api/token/refresh/`;

const apiClient = axios.create({
    baseURL: STREAK + "/",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
});

apiClient.interceptors.request.use((config) => {
    const token = TokenStorage.getAccess();
    if (token) config.headers = config.headers || {};
    if (token) config.headers['Authorization'] = `Bearer ${token}`;
    return config;
});

apiClient.interceptors.response.use(
    (resp) => resp,
    async (error) => {
        const original = error.config;
        if (error?.response?.status === 401 && !original?._retry) {
            original._retry = true;
            const refresh = TokenStorage.getRefresh();
            if (!refresh) {
                TokenStorage.clear();
                if (window.location.pathname !== "/login") window.location.href = "/login";
                return Promise.reject(error);
            }
            try {
                const r = await axios.post(JWT_REFRESH, { refresh });
                TokenStorage.setAccess(r.data.access);
                original.headers = { ...(original.headers || {}), Authorization: `Bearer ${r.data.access}` };
                return apiClient.request(original);
            } catch (e) {
                TokenStorage.clear();
                if (window.location.pathname !== "/login") window.location.href = "/login";
                return Promise.reject(e);
            }
        }
        return Promise.reject(error);
    }
);

export default apiClient;
