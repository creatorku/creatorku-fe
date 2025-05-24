import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { login, register } from "../../api/auth";
import { setUser } from "../../lib/helpers/authHelpers";
import useAuth from "../../hooks/useAuth";

const Register: React.FC = () => {
	const { updateAuthState } = useAuth();
	const navigate = useNavigate();
	const { toast } = useToast();
	const [name, setName] = useState("");
	const [username, setUsername] = useState("");
	const [email, setEmail] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [password, setPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [agreeTerms, setAgreeTerms] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!agreeTerms) {
			toast({
				title: "Terms required",
				description: "You must agree to the terms and conditions.",
				variant: "destructive",
			});
			return;
		}

		if (password.length < 8) {
			toast({
				title: "Password too short",
				description: "Password must be at least 8 characters long.",
				variant: "destructive",
			});
			return;
		}

		if (password !== confirmPassword) {
			toast({
				title: "Password mismatch",
				description: "Passwords do not match. Please try again.",
				variant: "destructive",
			});
			return;
		}

		setIsLoading(true);

		try {
			const registerResponse = await register({
				name,
				username,
				email,
				password,
			});

			if (registerResponse.status === "success") {
				const loginResponse = await login({
					username_or_email: email,
					password,
				});

				if (loginResponse.status === "success") {
					setUser(loginResponse.user);
					updateAuthState();
					toast({
						title: "Account created!",
						description: "You have successfully registered.",
						variant: "default",
					});
					setIsLoading(false);

					navigate("/dashboard");
				}
			}
		} catch (error) {
			setIsLoading(false);
			toast({
				title: "Registration failed",
				description:
					error.response.data.message ??
					"An error occurred, please check your credentials and try again.",
				variant: "destructive",
			});
		}
	};

	const handleGoogleRegister = () => {
		toast({
			title: "Google registration",
			description:
				"Google registration functionality would be implemented here.",
			variant: "default",
		});
	};

	return (
		<AuthLayout
			title="Create your account"
			subtitle="Start your journey as a content creator"
			authType="register"
		>
			<form onSubmit={handleSubmit} className="space-y-4">
				<div>
					<label
						htmlFor="name"
						className="block text-sm font-medium text-gray-700 mb-1"
					>
						Full Name
					</label>
					<Input
						id="name"
						type="text"
						placeholder="Enter your full name"
						value={name}
						onChange={(e) => setName(e.target.value)}
						required
						className="w-full"
					/>
				</div>

				<div>
					<label
						htmlFor="username"
						className="block text-sm font-medium text-gray-700 mb-1"
					>
						Username
					</label>
					<Input
						id="username"
						type="text"
						placeholder="Enter your username"
						value={username}
						onChange={(e) => setUsername(e.target.value)}
						required
						className="w-full"
					/>
				</div>

				<div>
					<label
						htmlFor="email"
						className="block text-sm font-medium text-gray-700 mb-1"
					>
						Email
					</label>
					<Input
						id="email"
						type="email"
						placeholder="Enter your email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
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
						placeholder="Create a password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						required
						className="w-full"
					/>
					<p className="text-xs text-gray-500 mt-1">
						Must be at least 8 characters with letters, numbers, and
						special characters.
					</p>
				</div>

				<div>
					<label
						htmlFor="confirmPassword"
						className="block text-sm font-medium text-gray-700 mb-1"
					>
						Password
					</label>
					<Input
						id="confirmPassword"
						type="password"
						placeholder="Confirm your password"
						value={confirmPassword}
						onChange={(e) => setConfirmPassword(e.target.value)}
						required
						className="w-full"
					/>
					<p className="text-xs text-gray-500 mt-1">
						Password confirmation must match the password.
					</p>
				</div>

				<div className="flex items-center space-x-2">
					<Checkbox
						id="terms"
						checked={agreeTerms}
						onCheckedChange={(checked: boolean) =>
							setAgreeTerms(checked)
						}
					/>
					<label htmlFor="terms" className="text-sm text-gray-600">
						I agree to the{" "}
						<a
							href="/terms"
							className="text-brand-orange hover:underline"
						>
							Terms of Service
						</a>{" "}
						and{" "}
						<a
							href="/privacy"
							className="text-brand-orange hover:underline"
						>
							Privacy Policy
						</a>
					</label>
				</div>

				<Button
					type="submit"
					className="w-full bg-brand-orange hover:bg-brand-orange/90"
					disabled={isLoading}
				>
					{isLoading ? "Creating account..." : "Create account"}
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
					onClick={handleGoogleRegister}
				>
					<img
						src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
						alt="Google logo"
						className="w-5 h-5 mr-2"
					/>
					Sign up with Google
				</Button>
			</form>
		</AuthLayout>
	);
};

export default Register;
