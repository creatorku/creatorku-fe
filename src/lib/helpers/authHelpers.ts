import Cookies from "js-cookie";

/**
 * Check if the user is authenticated
 * @returns boolean indicating authentication status
 */
export const isAuthenticated = (): boolean => {
	return !!Cookies.get("authToken");
};

/**
 * Get the current user's name
 * @returns User name or null if not authenticated
 */
export const getUserName = (): string | null => {
	return localStorage.getItem("userName");
};

/**
 * Log out the user
 */
export const logoutUser = (): void => {
	clearToken();
};

/**
 * Mock Google authentication
 * This would be replaced with actual Google OAuth in a real application
 */
export const authenticateWithGoogle = async (): Promise<{
	success: boolean;
	userName?: string;
}> => {
	// Simulate API delay
	await new Promise((resolve) => setTimeout(resolve, 1000));

	// Mock successful authentication
	return {
		success: true,
		userName: "Google User",
	};
};

/**
 * Get auth token from cookies
 */
export const getToken = (): string | undefined => {
	return Cookies.get("authToken");
};

/**
 * Set auth token in cookies
 * @param token - The token to set
 * @param rememberMe - Whether to remember the token for 30 days or 3 days
 */
export const setToken = (token: string, rememberMe: boolean = false): void => {
	Cookies.set("authToken", token, {
		expires: rememberMe ? 30 : 3,
		path: "/",
		secure: import.meta.env.PROD,
		sameSite: "Strict",
	});
};

/**
 * Clear auth token and user data upon logout
 */
export const clearToken = (): void => {
	Cookies.remove("authToken", { path: "/" });
	Cookies.remove("user", { path: "/" });
};

/**
 * @param user - The user object to set in cookies
 */
export const setUser = (
	user: Record<string, unknown>,
	rememberMe: boolean = false
): void => {
	Cookies.set("user", JSON.stringify(user), {
		expires: rememberMe ? 30 : 3,
		path: "/",
		sameSite: "Strict",
		secure: import.meta.env.PROD,
	});
};

/**
 * @returns The user object from cookies
 */
export const getUser = (): Record<string, unknown> | null => {
	const user = Cookies.get("user");
	return user ? JSON.parse(user) : null;
};
