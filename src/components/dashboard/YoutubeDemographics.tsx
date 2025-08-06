import React from "react";
import StatCard from "./StatCard";
import DemographicsChart from "./DemographicsChart";
import { ArrowRight, ExternalLink, Zap } from "lucide-react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import { LoginSocialGoogle } from "reactjs-social-login";
import { useQuery } from "@tanstack/react-query";
import { YoutubeData } from "../../lib/interface/interfaceAnalytics";
import {
	connectYoutube,
	getCurrentConnections,
	getYoutubeData,
} from "../../api/analytics";
import DemographicsSkeleton from "../skeletons/DemographicsSkeleton";

interface YoutubeDemographicsProps {
	isConnected: boolean;
}

const YoutubeDemographics = React.memo(() => {
	const [loggedIn, setLoggedIn] = React.useState(false);

	const connectionsQuery = useQuery({
		queryKey: ["currentConnections", loggedIn],
		queryFn: async () => {
			try {
				const response = await getCurrentConnections();
				return response;
			} catch (error) {
				console.error("Error fetching current connections: ", error);
				return {
					status: "error",
					data: null,
				};
			}
		},
		staleTime: 1000 * 60 * 5, // 5 minutes
		refetchOnWindowFocus: false,
	});

	const youtubeDataQuery = useQuery({
		queryKey: ["youtubeData", connectionsQuery],
		queryFn: async () => {
			try {
				return await getYoutubeData();
			} catch (error) {
				console.error("Error fetching YouTube data: ", error);
				return {
					status: "error",
					data: null,
				};
			}
		},
		staleTime: 1000 * 60 * 5, // 5 minutes
		refetchOnWindowFocus: false,
		retry: false,
	});

	const { data: connectionData, error: connectionError } = connectionsQuery;
	const {
		data: youtubeData,
		error: youtubeError,
		isLoading,
	} = youtubeDataQuery;

	const resolveGoogleLogin = async ({ provider, data }) => {
		// Handle the resolved data from Google login
		try {
			console.log("Google login data: ", data);
			const response = await connectYoutube({
				authorization_code: data.access_token as string,
				redirect_uri: window.location.href + "/dashboard",
			});

			if (response.status === "success") {
				setLoggedIn(true);
				return;
			}

			return {
				status: "Failed",
				data: null,
			};
		} catch (error) {
			console.error("Error connecting YouTube account: ", error);
			return {
				status: "Failed",
				data: null,
			};
		}
	};

	React.useEffect(() => {
		if (connectionData && connectionData.data) {
			setLoggedIn(connectionData.data.youtube.connected);
		}
	}, [connectionData]);

	// Mock data for the overview charts
	const platformData = [
		{ name: "YouTube", value: 75, color: "#FF0000" },
		{ name: "Instagram", value: 25, color: "#833AB4" },
	];

	const engagementData = [
		{ name: "Jan", value: 40 },
		{ name: "Feb", value: 35 },
		{ name: "Mar", value: 50 },
		{ name: "Apr", value: 65 },
		{ name: "May", value: 55 },
		{ name: "Jun", value: 80 },
	];

	const growthData = [
		{ name: "Jan", value: 120 },
		{ name: "Feb", value: 145 },
		{ name: "Mar", value: 160 },
		{ name: "Apr", value: 190 },
		{ name: "May", value: 210 },
		{ name: "Jun", value: 270 },
	];

	if (isLoading) {
		return <DemographicsSkeleton />;
	}

	if (
		!connectionData ||
		!connectionData.data ||
		!connectionData.data.youtube.connected
	) {
		return (
			<div className="flex flex-col items-center justify-center py-6 text-center">
				<div className="bg-gray-100 p-4 rounded-full mb-2">
					<ExternalLink size={24} className="text-gray-400" />
				</div>
				<h4 className="text-lg font-medium mb-1">Connect Youtube</h4>
				<p className="text-gray-500 max-w-xs mb-4">
					Connect your Instagram account to view detailed analytics
					and metrics
				</p>
				<LoginSocialGoogle
					isOnlyGetToken
					client_id={import.meta.env.VITE_GOOGLE_CLIENT_ID || ""}
					onResolve={resolveGoogleLogin}
					onReject={(error) => {
						console.error(error);
					}}
					redirect_uri={window.location.href}
				>
					<Button className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 hover:opacity-90">
						Connect Account
					</Button>
				</LoginSocialGoogle>
			</div>
		);
	}

	if (youtubeError) {
		return (
			<div className="text-red-500">
				Error fetching YouTube data: {youtubeError.message}
			</div>
		);
	}

	if (youtubeData) {
		return (
			<>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
					<StatCard
						title="Views"
						value={youtubeData && youtubeData.data.views_count}
						change={8.1}
						type="views"
					/>
					<StatCard
						title="Total Videos"
						value={youtubeData && youtubeData.data.videos_count}
						change={12.3}
						type="videos"
					/>
					<StatCard
						title="Subscribers"
						value={
							youtubeData && youtubeData.data.subscribers_count
						}
						change={3.7}
						type="subscribers"
					/>
				</div>

				<div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
					<div className="xl:col-span-2">
						<div className="card-wrapper h-full">
							<div className="flex justify-between items-center mb-4">
								<h3 className="text-lg font-semibold">
									Audience Growth
								</h3>
								<select className="text-sm border rounded p-1">
									<option>Last 6 months</option>
									<option>Last 3 months</option>
									<option>Last year</option>
								</select>
							</div>
							<DemographicsChart
								title=""
								type="bar"
								data={growthData}
								hideTitle={true}
							/>
						</div>
					</div>

					<div className="xl:col-span-2">
						<div className="card-wrapper h-full">
							<h3 className="text-lg font-semibold mb-4">
								Platform Distribution
							</h3>
							<DemographicsChart
								title=""
								type="pie"
								data={platformData}
								hideTitle={true}
								hideLegend={true}
							/>
							<div className="mt-4 space-y-2">
								<div className="flex items-center justify-between text-sm">
									<div className="flex items-center">
										<span className="inline-block w-3 h-3 rounded-full bg-red-500 mr-2"></span>
										<span>YouTube</span>
									</div>
									<span className="font-medium">75%</span>
								</div>
								<div className="flex items-center justify-between text-sm">
									<div className="flex items-center">
										<span className="inline-block w-3 h-3 rounded-full bg-purple-500 mr-2"></span>
										<span>Instagram</span>
									</div>
									<span className="font-medium">25%</span>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div className="xl:col-span-2 mb-8">
					<div className="card-wrapper h-full">
						<h3 className="text-lg font-semibold mb-4">
							Recent Engagement
						</h3>
						<DemographicsChart
							title=""
							type="line"
							data={engagementData}
							hideTitle={true}
						/>
						<div className="mt-4 flex justify-between items-center">
							<div>
								<p className="text-sm text-gray-500">
									30-day Average
								</p>
								<p className="text-lg font-bold">54.17%</p>
							</div>
							<Link
								to="/dashboard/digital-portfolio"
								className="text-sm text-[#7573c0] hover:underline flex items-center"
							>
								Update portfolio
								<ArrowRight size={14} className="ml-1" />
							</Link>
						</div>
					</div>
				</div>

				<div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
					<div className="xl:col-span-2">
						<div className="card-wrapper">
							<h3 className="text-lg font-semibold mb-4">
								Platform Analytics
							</h3>

							<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
								<div className="bg-gray-50 p-3 rounded-lg">
									<p className="text-xs text-gray-500">
										Views
									</p>
									<p className="text-xl font-bold">345,127</p>
									<p className="text-xs text-green-500 flex items-center mt-1">
										<Zap size={12} className="mr-1" />
										+5.48% from last month
									</p>
								</div>

								<div className="bg-gray-50 p-3 rounded-lg">
									<p className="text-xs text-gray-500">
										Subscribers
									</p>
									<p className="text-xl font-bold">612</p>
									<p className="text-xs text-green-500 flex items-center mt-1">
										<Zap size={12} className="mr-1" />
										+2.1% from last month
									</p>
								</div>

								<div className="bg-gray-50 p-3 rounded-lg">
									<p className="text-xs text-gray-500">
										Engagement Rate
									</p>
									<p className="text-xl font-bold">4.8%</p>
									<p className="text-xs text-red-500 flex items-center mt-1">
										<Zap size={12} className="mr-1" />
										-0.3% from last month
									</p>
								</div>
							</div>

							<Link
								to="/dashboard"
								className="flex items-center text-sm text-[#7573c0] hover:underline mt-4"
							>
								View detailed YouTube analytics
								<ArrowRight size={14} className="ml-1" />
							</Link>
						</div>
					</div>
				</div>
			</>
		);
	}
});
export default YoutubeDemographics;
