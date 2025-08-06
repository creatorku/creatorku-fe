import React from "react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GeneralComponent from "../../components/dashboard/settings/General";
import AccountComponent from "../../components/dashboard/settings/Account";
import NotificationsComponent from "../../components/dashboard/settings/Notifications";
import LocalizationComponent from "../../components/dashboard/settings/Localization";
import HelpComponent from "../../components/dashboard/settings/Help";

const Settings: React.FC = () => {
	return (
		<DashboardLayout userName="Ali Pertama">
			<div className="mb-6">
				<h2 className="text-2xl font-bold mb-2">Settings</h2>
				<p className="text-gray-600">
					Manage your account preferences and settings.
				</p>
			</div>

			<Tabs defaultValue="general" className="w-full overflow-auto">
				<TabsList className="mb-6 overflow-x-auto">
					<TabsTrigger value="general">General</TabsTrigger>
					<TabsTrigger value="account">Account</TabsTrigger>
					<TabsTrigger value="notifications">
						Notifications
					</TabsTrigger>
					<TabsTrigger value="language">Language</TabsTrigger>
					<TabsTrigger value="help">Help & FAQ</TabsTrigger>
				</TabsList>

				<TabsContent value="general" className="space-y-6">
					<GeneralComponent />
				</TabsContent>

				<TabsContent value="account" className="space-y-6">
					<AccountComponent />
				</TabsContent>

				<TabsContent value="notifications" className="space-y-6">
					<NotificationsComponent />
				</TabsContent>

				<TabsContent value="language" className="space-y-6">
					<LocalizationComponent />
				</TabsContent>

				<TabsContent value="help" className="space-y-6">
					<HelpComponent />
				</TabsContent>
			</Tabs>
		</DashboardLayout>
	);
};

export default Settings;
