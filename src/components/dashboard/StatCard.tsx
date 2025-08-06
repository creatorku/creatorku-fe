import React from "react";
import {
	ArrowUpRight,
	ArrowDownRight,
	Eye,
	Users,
	Video,
	Zap,
	BarChart3,
	TrendingUp,
} from "lucide-react";
import { Skeleton } from "../ui/skeleton";

interface StatCardProps {
	title: string;
	value: string | number;
	change: number;
	type:
		| "views"
		| "subscribers"
		| "videos"
		| "audience"
		| "engagement"
		| "growth";
	isSkeleton?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({
	title,
	value,
	change,
	type,
	isSkeleton,
}) => {
	const isPositive = change >= 0;

	const getIcon = () => {
		switch (type) {
			case "views":
				return <Eye size={24} className="text-white" />;
			case "subscribers":
				return <Users size={24} className="text-white" />;
			case "videos":
				return <Video size={24} className="text-white" />;
			case "audience":
				return <Users size={24} className="text-white" />;
			case "engagement":
				return <BarChart3 size={24} className="text-white" />;
			case "growth":
				return <TrendingUp size={24} className="text-white" />;
			default:
				return <Eye size={24} className="text-white" />;
		}
	};

	if (isSkeleton) {
		return (
			<div className="stat-card">
				<div className="flex flex-col gap-1.5">
					<div className="flex justify-between items-start">
						<div className="metric-title skeleton">
							<Skeleton className="w-24 h-4" />
						</div>
						<div className="bg-white/20 p-3 rounded-full">
							<Zap size={24} className="text-white" />
						</div>
					</div>
					<div className="metric-value skeleton">
						<Skeleton className="w-16 h-6" />
					</div>
					<div className="metric-change skeleton">
						<Skeleton className="w-32 h-4" />
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="stat-card">
			<div className="flex flex-col gap-1.5">
				<div className="flex justify-between items-start">
					<h3 className="metric-title">{title}</h3>
					<div className="bg-white/20 p-3 rounded-full">
						{getIcon()}
					</div>
				</div>
				<p className="metric-value">{value}</p>
				<div
					className={`metric-change ${
						isPositive ? "metric-positive" : "metric-negative"
					}`}
				>
					<span className="flex items-start">
						{isPositive ? (
							<ArrowUpRight size={16} />
						) : (
							<ArrowDownRight size={16} />
						)}
						{isPositive ? "+" : ""}
						{change}% Since last 7 days.
					</span>
				</div>
			</div>
		</div>
	);
};

export default StatCard;
