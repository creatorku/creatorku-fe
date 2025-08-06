import React, { useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, Globe, Trash2 } from "lucide-react";
import { getCurrentConnections } from "../../../api/analytics";

interface ConnectionData {
	youtube: boolean;
	instagram: boolean;
}

const AccountComponent: React.FC = () => {
	const [connections, setConnections] = React.useState<ConnectionData | null>(
		null
	);

	const getConnections = React.useCallback(async () => {
		try {
			const response = await getCurrentConnections();
			if (response.status === "success") {
				setConnections(response.data);
			}
		} catch (error) {
			console.error("Error fetching connections: ", error);
			setConnections(null);
		}
	}, []);

	React.useEffect(() => {
		getConnections();
	}, [getConnections]);

	return (
		<div className="card-wrapper">
			<h3 className="text-lg font-semibold mb-4">Account Security</h3>

			<div className="space-y-4">
				<div>
					<Label htmlFor="currentPassword">Current Password</Label>
					<Input
						id="currentPassword"
						type="password"
						className="mt-1"
					/>
				</div>

				<div>
					<Label htmlFor="newPassword">New Password</Label>
					<Input id="newPassword" type="password" className="mt-1" />
				</div>

				<div>
					<Label htmlFor="confirmPassword">
						Confirm New Password
					</Label>
					<Input
						id="confirmPassword"
						type="password"
						className="mt-1"
					/>
				</div>

				<div>
					<Button className="gap-2">
						<Lock size={16} />
						Change Password
					</Button>
				</div>
			</div>

			<div className="mt-8 pt-6 border-t border-gray-200">
				<h4 className="text-base font-medium mb-2">
					Connected Accounts
				</h4>
				<p className="text-sm text-gray-600 mb-4">
					Manage accounts connected to your Creatorku profile
				</p>

				<div className="space-y-3">
					<div className="flex justify-between items-center p-3 border rounded-md">
						<div className="flex items-center gap-3">
							<div className="bg-red-500 p-1.5 rounded-full text-white">
								<Globe size={16} />
							</div>
							<div>
								<p className="font-medium">Google</p>
								<p className="text-xs text-gray-500">
									Connected as ali@gmail.com
								</p>
							</div>
						</div>
						<Button variant="outline" size="sm">
							Disconnect
						</Button>
					</div>

					<div className="flex justify-between items-center p-3 border rounded-md">
						<div className="flex items-center gap-3">
							<div className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 p-1.5 rounded-full text-white">
								<Globe size={16} />
							</div>
							<div>
								<p className="font-medium">Instagram</p>
								<p className="text-xs text-gray-500">
									Not connected
								</p>
							</div>
						</div>
						<Button variant="outline" size="sm">
							Connect
						</Button>
					</div>
				</div>
			</div>

			<div className="mt-8 pt-6 border-t border-gray-200">
				<h4 className="text-base font-medium text-red-500 mb-2">
					Danger Zone
				</h4>
				<p className="text-sm text-gray-600 mb-4">
					Once you delete your account, there is no going back. Please
					be certain.
				</p>
				<Button variant="destructive" className="gap-2">
					<Trash2 size={16} />
					Delete Account
				</Button>
			</div>
		</div>
	);
};

export default AccountComponent;
