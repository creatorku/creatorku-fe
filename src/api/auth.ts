import { api, ApiResponse } from "./axios";
import { clearToken, setToken } from "../lib/helpers/authHelpers";

interface LoginBody {
	username_or_email: string;
	password: string;
}

interface RegisterBody {
	name: string;
	username: string;
	email: string;
	password: string;
}

interface UpdatePasswordBody {
	old_password: string;
	new_password: string;
}

const login = async (body: LoginBody, rememberMe: boolean = false) => {
	try {
		const response = await api.post<ApiResponse>("/api/login", body);

		if (response.data.code === 200) {
			setToken(response.data.data.token as string, rememberMe);

			return {
				status: "success",
				user: response.data.data.user as Record<string, unknown>,
				token: response.data.data.token as string,
				...response.data.data,
			};
		}

		throw new Error(`Authentication Failed: ${response.data.message}}`);
	} catch (error) {
		console.error("Authentication Error: ", error);
		throw error;
	}
};

const logout = async () => {
	clearToken();
	return {
		status: "success",
	};
};

const register = async (body: RegisterBody) => {
	try {
		const response = await api.post<ApiResponse>("/api/register", body);

		if (response.data.code === 201) {
			return {
				status: "success",
				user: response.data.data.user as Record<string, unknown>,
				...response.data.data,
			};
		}

		throw new Error(`Registration Failed: ${response.data.message}`);
	} catch (error) {
		console.error("Registration Error", error);
		throw error;
	}
};

const updatePassword = async (body: UpdatePasswordBody) => {
	try {
		const response = await api.patch<ApiResponse>("/api/my-password", body);

		if (response.data.code === 200) {
			return {
				status: "success",
				...response.data,
			};
		}
	} catch (error) {
		console.error("Update Password Error", error);
		throw error;
	}
};

const getUserProfile = async () => {
	try {
		const response = await api.get<ApiResponse>("/api/user");

		if (response.data.code === 200) {
			return {
				status: "success",
				...response.data,
			};
		}

		return {
			status: "error",
			message: response.data.message,
			data: null,
		};
	} catch (error) {
		console.error("Get User Profile Error", error);
		throw error;
	}
};

export { login, logout, register, updatePassword, getUserProfile };
