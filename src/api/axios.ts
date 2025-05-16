import axios from "axios";
import { getToken } from "../lib/helpers/authHelpers";

export interface ApiResponse<T = unknown> {
	code: number;
	message: string;
	data: Record<string, T> | null;
}

const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
	headers: {
		"Content-Type": "application/json",
	},
});

api.interceptors.request.use((config) => {
	const token = getToken();
	const publicUrls = ["/api/register", "/api/login"];

	const isPublicUrl = publicUrls.some((url) => config.url?.includes(url));

	if (!isPublicUrl) {
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
	}
	return config;
});

export { api };
