import axios from "axios";

const baseURL =
    import.meta.env.VITE_API_BASE_URL ||
    (import.meta.env.DEV ? "http://localhost:5000/api/v1" : undefined);

const api = axios.create({
    baseURL,

    withCredentials: true,

    timeout: 30000,

    headers: {
        "Content-Type": "application/json",
    },
});

let refreshPromise = null;

api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const config = error.config;

        if (
            error.code === "ECONNABORTED" &&
            config &&
            !config.__retry &&
            ["get", "head", "options"].includes(config.method?.toLowerCase())
        ) {
            config.__retry = true;

            await new Promise((resolve) =>
                setTimeout(resolve, 2000)
            );

            return api(config);
        }

        const isAuthRequest = /\/auth\/(login|send-otp|verify-otp|resend-otp|forgot-password|reset-password|refresh-token)/.test(config?.url || "");
        if (error.response?.status === 401 && config && !config.__authRetry && !isAuthRequest) {
            config.__authRetry = true;

            try {
                if (!refreshPromise) {
                    refreshPromise = api.post("/auth/refresh-token");
                }
                await refreshPromise;
                return api(config);
            } catch (refreshError) {
                return Promise.reject(refreshError);
            } finally {
                refreshPromise = null;
            }
        }

        return Promise.reject(error);
    }
);

export default api;
