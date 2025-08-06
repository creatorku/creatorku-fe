import {
	SocialConnected,
	YoutubeData,
	InstagramData,
	InstagramConnectBody,
	YoutubeConnectBody,
} from "../lib/interface/interfaceAnalytics";
import { api, ApiResponse } from "./axios";

const getApiHandler = async <T = unknown>(url: string) => {
	try {
		const response = await api.get<ApiResponse<T>>(url);

		if (response.data.code === 200) {
			return {
				status: "success",
				data: response.data.data,
			};
		} else {
			return {
				status: "error",
				data: null,
			};
		}
	} catch (error) {
		console.error(`Error fetching data from ${url}: `, error);
		return {
			status: "error",
			data: null,
		};
	}
};

const postApiHandler = async <T = unknown>(url: string, body: object) => {
	try {
		const response = await api.post<ApiResponse<T>>(url, body);

		if (response.data.code === 200) {
			return {
				status: "success",
				data: response.data.data,
			};
		} else {
			return {
				status: "error",
				data: null,
			};
		}
	} catch (error) {
		console.error(`Error posting data to ${url}: `, error);
		return {
			status: "error",
			data: null,
		};
	}
};

const getCurrentConnections = async () =>
	await getApiHandler<SocialConnected>("/api/me/connected");

const connectYoutube = async (body: YoutubeConnectBody) =>
	await postApiHandler("/api/connect/youtube", body);

const disconnectYoutube = async () =>
	await postApiHandler("/api/disconnect/youtube", {});

const getYoutubeData = async () =>
	await getApiHandler<YoutubeData>("/api/analytic/youtube");

const connectInstagram = async (body: InstagramConnectBody) =>
	await postApiHandler("/api/connect/instagram", body);

const getInstagramData = async () =>
	await getApiHandler<InstagramData>("/api/analytic/instagram");

const disconnectInstagram = async () =>
	await postApiHandler("/api/disconnect/instagram", {});

export {
	getCurrentConnections,
	connectInstagram,
	connectYoutube,
	getYoutubeData,
	getInstagramData,
	disconnectYoutube,
	disconnectInstagram,
};
