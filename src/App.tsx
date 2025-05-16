import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
	BrowserRouter,
	Routes,
	Route,
	Navigate,
	Outlet,
} from "react-router-dom";
import useAuth, { AuthProvider } from "./hooks/useAuth";

// Landing pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Auth pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Dashboard pages
import Overview from "./pages/dashboard/Overview";
import Profile from "./pages/dashboard/Profile";
import DigitalPortfolio from "./pages/dashboard/DigitalPortfolio";
import Settings from "./pages/dashboard/Settings";

// Public portfolio page
import Portfolio from "./pages/portfolio/Portfolio";

// Protected route component
const ProtectedRoute = () => {
	const { isAuthenticated, isLoading } = useAuth();

	if (isLoading) {
		return <div>Loading...</div>; // Show a loading state while checking authentication
	}

	if (!isAuthenticated) {
		return <Navigate to="/login" replace />;
	}

	return (
		<>
			<Outlet />
		</>
	);
};

const PublicOnlyRoute = () => {
	const { isAuthenticated, isLoading } = useAuth();

	if (isLoading) {
		return <div>Loading...</div>; // Show a loading state while checking authentication
	}

	if (isAuthenticated) {
		return <Navigate to="/dashboard" replace />;
	}

	return (
		<>
			<Outlet />
		</>
	);
};

const queryClient = new QueryClient();

const App = () => (
	<QueryClientProvider client={queryClient}>
		<TooltipProvider>
			<Toaster />
			<Sonner />
			<BrowserRouter>
				<AuthProvider>
					<Routes>
						{/* Public routes */}
						<Route path="/" element={<Index />} />
						<Route
							path="/portfolio/:username"
							element={<Portfolio />}
						/>

						<Route element={<PublicOnlyRoute />}>
							<Route path="/login" element={<Login />} />
							<Route path="/register" element={<Register />} />
						</Route>

						{/* Protected dashboard routes */}
						<Route path="/dashboard" element={<ProtectedRoute />}>
							<Route index element={<Overview />}></Route>

							<Route path="profile" element={<Profile />} />
							<Route
								path="digital-portfolio"
								element={<DigitalPortfolio />}
							/>
							<Route path="settings" element={<Settings />} />
						</Route>

						{/* Logout route */}
						<Route
							path="/logout"
							element={<Navigate to="/login" replace />}
						/>

						{/* Catch-all route */}
						<Route path="*" element={<NotFound />} />
					</Routes>
				</AuthProvider>
			</BrowserRouter>
		</TooltipProvider>
	</QueryClientProvider>
);

export default App;
