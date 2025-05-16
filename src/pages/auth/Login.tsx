import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { getUserProfile, login } from "../../api/auth";
import { getUser, setUser } from "../../lib/helpers/authHelpers";

const Login: React.FC = () => {
	const navigate = useNavigate();
	const { toast } = useToast();
	const [usernameOrEmail, setUsernameOrEmail] = useState("");
	const [password, setPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [rememberMe, setRememberMe] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);

		try {
			const loginResponse = await login(
				{
					username_or_email: usernameOrEmail,
					password,
				},
				rememberMe
			);

			if (loginResponse.status === "success") {
				const userResponse = await getUserProfile();
				console.log("User response: ", userResponse);

				if (userResponse.status === "success") {
					const user = userResponse.data;
					setUser(user);
				}

				toast({
					title: "Login successful",
					description: "You have successfully logged in.",
					variant: "default",
				});
			}

			navigate("/dashboard");
		} catch (error) {
			console.error("Login error: ", error);
			toast({
				title: "Login failed",
				description: "An error occurred, please try again.",
				variant: "destructive",
			});
		} finally {
			setIsLoading(false);
		}
	};

	const handleGoogleLogin = () => {
		toast({
			title: "Google login",
			description:
				"Google login functionality would be implemented here.",
			variant: "default",
		});
	};

	return (
		<AuthLayout
			title="Sign in to your account"
			subtitle="Welcome back! Please enter your details."
			authType="login"
		>
			<form onSubmit={handleSubmit} className="space-y-4">
				<div>
					<label
						htmlFor="email"
						className="block text-sm font-medium text-gray-700 mb-1"
					>
						Email
					</label>
					<Input
						id="username-email"
						type="text"
						placeholder="Enter your username or email"
						value={usernameOrEmail}
						onChange={(e) => setUsernameOrEmail(e.target.value)}
						required
						className="w-full"
					/>
				</div>

				<div>
					<label
						htmlFor="password"
						className="block text-sm font-medium text-gray-700 mb-1"
					>
						Password
					</label>
					<Input
						id="password"
						type="password"
						placeholder="Enter your password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						required
						className="w-full"
					/>
				</div>

				<div className="flex items-center justify-between">
					<div className="flex items-center space-x-2">
						<Checkbox
							id="remember-me"
							checked={rememberMe}
							onCheckedChange={(checked: boolean) =>
								setRememberMe(checked)
							}
						/>
						<label
							htmlFor="remember-me"
							className="text-sm text-gray-600"
						>
							Remember me
						</label>
					</div>

					<a
						href="/forgot-password"
						className="text-sm text-brand-orange hover:underline"
					>
						Forgot password?
					</a>
				</div>

				<Button
					type="submit"
					className="w-full bg-brand-orange hover:bg-brand-orange/90"
					disabled={isLoading}
				>
					{isLoading ? "Signing in..." : "Sign in"}
				</Button>

				<div className="relative my-6">
					<div className="absolute inset-0 flex items-center">
						<div className="w-full border-t border-gray-300"></div>
					</div>
					<div className="relative flex justify-center text-sm">
						<span className="px-2 bg-white text-gray-500">
							Or continue with
						</span>
					</div>
				</div>

				<Button
					type="button"
					variant="outline"
					className="w-full"
					onClick={handleGoogleLogin}
				>
					<img
						src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
						alt="Google logo"
						className="w-5 h-5 mr-2"
					/>
					Sign in with Google
				</Button>
			</form>
		</AuthLayout>
	);
};

export default Login;
