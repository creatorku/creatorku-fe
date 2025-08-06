import React from "react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import YoutubeDemographics from "../../components/dashboard/YoutubeDemographics";
import InstagramDemographics from "../../components/dashboard/InstagramDemographics";
import { Skeleton } from "../../components/ui/skeleton";

const Overview: React.FC = () => {
	return (
		<DashboardLayout userName="Ali Pertama">
			<div className="mb-6">
				<h2 className="text-2xl font-bold mb-2">Dashboard Overview</h2>
				<p className="text-gray-600">
					Get a snapshot of your performance across all connected
					platforms.
				</p>
			</div>

			<Tabs defaultValue="youtube">
				<TabsList className="mb-4">
					<TabsTrigger value="youtube" className="w-full">
						Youtube
					</TabsTrigger>
					<TabsTrigger value="instagram" className="w-full">
						Instagram
					</TabsTrigger>
				</TabsList>

				<TabsContent value="youtube">
					<YoutubeDemographics />
				</TabsContent>
				<TabsContent value="instagram">
					<InstagramDemographics />
				</TabsContent>
			</Tabs>

			<div className="card-wrapper">
				<div className="flex justify-between items-center mb-4">
					<h3 className="text-lg font-semibold">
						Digital Portfolio Status
					</h3>
					<Button variant="outline" size="sm" asChild>
						<Link to="/dashboard/digital-portfolio">
							Edit Portfolio
						</Link>
					</Button>
				</div>

				<div className="bg-gray-50 border border-gray-100 rounded-lg p-4">
					<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
						<div>
							<h4 className="font-medium">Public Portfolio</h4>
							<p className="text-sm text-gray-600">
								Your portfolio is live and publicly accessible.
							</p>
							<p className="text-xs mt-1">
								<span className="text-green-500">●</span> Last
								updated: 2 days ago
							</p>
						</div>

						<div className="sm:text-right">
							<p className="text-sm text-gray-500">Share Link</p>
							<p className="text-sm font-medium">
								creatorku.com/p/aliazerlyy
							</p>
							<Link
								to="/dashboard/digital-portfolio?tab=share"
								className="text-xs text-[#7573c0] hover:underline flex items-center mt-1 sm:justify-end"
							>
								Share portfolio
								<ArrowRight size={12} className="ml-1" />
							</Link>
						</div>
					</div>
				</div>
			</div>
		</DashboardLayout>
	);
};

export default Overview;
