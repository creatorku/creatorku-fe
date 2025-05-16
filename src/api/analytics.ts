import { api, ApiResponse } from "./axios";

interface YoutubeConnectBody {
	authorization_code: string;
	redirect_uri: string;
}

interface InstagramConnectBody {
	instagram_business_account_id: string;
	access_token: string;
	refresh_token: string;
	expires_in: number;
	obtained_at: number;
}

const getCurrentConnections = async () => {
	try {
		const response = await api.get<ApiResponse>("/api/connections");

		if (response.data.code === 200) {
			return {
				status: "success",
				data: response.data.data,
			};
		}

		return {
			status: "failed",
			message: response.data.message,
		};
	} catch (error) {
		console.error("Error fetching connections: ", error);
		throw error;
	}
};

const connectYoutube = async (body: YoutubeConnectBody) => {
	try {
		const response = await api.post<ApiResponse>(
			"/api/connect/youtube",
			body
		);

		if (response.data.code === 200) {
			return {
				status: "success",
				data: response.data.data,
			};
		}
	} catch (error) {
		console.error("Error connecting to YouTube: ", error);
		throw error;
	}
};

const disconnectYoutube = async () => {
	try {
		const response = await api.post<ApiResponse>("/api/disconnect/youtube");

		if (response.data.code === 200) {
			return {
				status: "success",
				data: response.data.data,
			};
		}
	} catch (error) {
		console.error("Error disconnecting from YouTube: ", error);
		throw error;
	}
};

const getYoutubeData = async () => {
	try {
		const response = await api.get<ApiResponse>("/api/analytic/youtube");

		if (response.data.code === 200) {
			return {
				status: "success",
				data: response.data.data,
			};
		}
		return {
			status: "failed",
			message: response.data.message,
		};
	} catch (error) {
		console.error("Error fetching YouTube data: ", error);
		throw error;
	}
};

const connectInstagram = async (body: InstagramConnectBody) => {
	try {
		const response = await api.post<ApiResponse>(
			"/api/connect/instagram",
			body
		);

		if (response.data.code === 200) {
			return {
				status: "success",
				data: response.data.data,
			};
		}
	} catch (error) {
		console.error("Error connecting to Instagram: ", error);
		throw error;
	}
};
