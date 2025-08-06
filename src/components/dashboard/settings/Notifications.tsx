import React from "react";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";

const NotificationsComponent: React.FC = () => {
	return (
		<div className="card-wrapper">
			<h3 className="text-lg font-semibold mb-4">
				Notification Preferences
			</h3>

			<div className="space-y-6">
				<div>
					<h4 className="text-base font-medium mb-3">
						Email Notifications
					</h4>
					<div className="space-y-3">
						<div className="flex items-center justify-between">
							<div>
								<p className="font-medium">Platform Updates</p>
								<p className="text-sm text-gray-500">
									Get notified about new features and updates
								</p>
							</div>
							<input
								type="checkbox"
								defaultChecked
								className="h-4 w-4"
							/>
						</div>

						<div className="flex items-center justify-between">
							<div>
								<p className="font-medium">
									Social Connection Alerts
								</p>
								<p className="text-sm text-gray-500">
									Get notified when your social accounts need
									reconnection
								</p>
							</div>
							<input
								type="checkbox"
								defaultChecked
								className="h-4 w-4"
							/>
						</div>

						<div className="flex items-center justify-between">
							<div>
								<p className="font-medium">Marketing Emails</p>
								<p className="text-sm text-gray-500">
									Receive promotional offers and news
								</p>
							</div>
							<input type="checkbox" className="h-4 w-4" />
						</div>
					</div>
				</div>

				<div>
					<h4 className="text-base font-medium mb-3">
						In-App Notifications
					</h4>
					<div className="space-y-3">
						<div className="flex items-center justify-between">
							<div>
								<p className="font-medium">Analytics Updates</p>
								<p className="text-sm text-gray-500">
									Get notified about significant changes in
									your analytics
								</p>
							</div>
							<input
								type="checkbox"
								defaultChecked
								className="h-4 w-4"
							/>
						</div>

						<div className="flex items-center justify-between">
							<div>
								<p className="font-medium">Portfolio Views</p>
								<p className="text-sm text-gray-500">
									Get notified when someone views your
									portfolio
								</p>
							</div>
							<input
								type="checkbox"
								defaultChecked
								className="h-4 w-4"
							/>
						</div>
					</div>
				</div>

				<div>
					<Button className="gap-2 bg-[#7573c0] hover:bg-[#6563b0]">
						<Bell size={16} />
						Save Notification Settings
					</Button>
				</div>
			</div>
		</div>
	);
};

export default NotificationsComponent;
