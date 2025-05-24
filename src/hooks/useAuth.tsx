import { useState, useEffect, createContext, useContext } from "react";
import {
	isAuthenticated as checkAuth,
	logoutUser,
} from "@/lib/helpers/authHelpers";
import { useNavigate } from "react-router-dom";

interface AuthContextType {
	isAuthenticated: boolean;
	isLoading: boolean;
	updateAuthState: () => void;
}

const AuthContext = createContext<AuthContextType>({
	isAuthenticated: false,
	isLoading: true,
	updateAuthState: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const navigate = useNavigate();

	const updateAuthState = () => {
		setIsAuthenticated(checkAuth());
	};

	useEffect(() => {
		setIsAuthenticated(checkAuth());
		setIsLoading(false);
	}, []);

	useEffect(() => {
		const interval = setInterval(() => {
			const stillAuthenticated = checkAuth();
			if (isAuthenticated && !stillAuthenticated) {
				logoutUser();
				navigate("/login");
			}
		}, 60000);

		return () => clearInterval(interval);
	}, [isAuthenticated, navigate]);

	return (
		<AuthContext.Provider
			value={{ isAuthenticated, isLoading, updateAuthState }}
		>
			{children}
		</AuthContext.Provider>
	);
};

const useAuth = () => useContext(AuthContext);

export default useAuth;
