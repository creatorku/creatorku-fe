import React from "react";
import StatCard from "../dashboard/StatCard";
import DemographicsChart from "../dashboard/DemographicsChart";
import { Skeleton } from "../ui/skeleton";
import { ArrowRight } from "lucide-react";

const DemographicsSkeleton: React.FC = () => {
	return (
		<>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
				<StatCard
					title="Total Audience"
					value="1,243"
					change={8.1}
					type="audience"
					isSkeleton
				/>
				<StatCard
					title="Total Engagement"
					value="25.4K"
					change={12.3}
					type="engagement"
					isSkeleton
				/>
				<StatCard
					title="Overall Growth"
					value="5.2%"
					change={3.7}
					type="growth"
					isSkeleton
				/>
			</div>

			<div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
				<div className="xl:col-span-2">
					<div className="card-wrapper h-full">
						<div className="flex justify-between items-center mb-4">
							<div className="text-lg font-semibold">
								<Skeleton className="w-16 h-4" />
							</div>
							<Skeleton className="w-24 h-4" />
						</div>
					</div>
				</div>

				<div className="xl:col-span-2">
					<div className="card-wrapper h-full">
						<h3 className="text-lg font-semibold mb-4">
							Platform Distribution
						</h3>
						<Skeleton className="w-full h-48 mb-4" />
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
						<Skeleton className="w-32 h-4" />
					</h3>
					<Skeleton className="w-full h-48 mb-4" />
					<div className="mt-4 flex justify-between items-center">
						<div>
							<div className="text-sm text-gray-500">
								<Skeleton className="w-24 h-4" />
							</div>
							<div className="text-lg font-bold">
								<Skeleton className="w-16 h-6" />
							</div>
						</div>
						<div className="flex items-center">
							<Skeleton className="w-24 h-4" />
							<ArrowRight size={14} className="ml-1" />
						</div>
					</div>
				</div>
			</div>

			{/* <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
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
				</div> */}
		</>
	);
};

export default DemographicsSkeleton;
