import React from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Languages } from "lucide-react";

const LocalizationComponent: React.FC = () => {
	return (
		<div className="card-wrapper">
			<h3 className="text-lg font-semibold mb-4">
				Language & Localization
			</h3>

			<div className="space-y-4">
				<div>
					<Label htmlFor="language">Interface Language</Label>
					<select
						id="language"
						className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm mt-1"
						defaultValue="en"
					>
						<option value="en">English</option>
						<option value="id">Bahasa Indonesia</option>
						<option value="ms">Bahasa Melayu</option>
						<option value="zh">Chinese (Simplified)</option>
						<option value="ja">Japanese</option>
						<option value="ko">Korean</option>
					</select>
				</div>

				<div>
					<Label htmlFor="dateFormat">Date Format</Label>
					<select
						id="dateFormat"
						className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm mt-1"
						defaultValue="DD-MM-YYYY"
					>
						<option value="DD-MM-YYYY">DD-MM-YYYY</option>
						<option value="MM-DD-YYYY">MM-DD-YYYY</option>
						<option value="YYYY-MM-DD">YYYY-MM-DD</option>
					</select>
				</div>

				<div>
					<Label htmlFor="timeFormat">Time Format</Label>
					<select
						id="timeFormat"
						className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm mt-1"
						defaultValue="24h"
					>
						<option value="24h">24-hour (14:30)</option>
						<option value="12h">12-hour (2:30 PM)</option>
					</select>
				</div>

				<div>
					<Button className="gap-2 bg-[#7573c0] hover:bg-[#6563b0]">
						<Languages size={16} />
						Save Language Settings
					</Button>
				</div>
			</div>
		</div>
	);
};

export default LocalizationComponent;
