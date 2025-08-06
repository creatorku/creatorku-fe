import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const GeneralComponent: React.FC = () => {
	return (
		<div className="card-wrapper">
			<h3 className="text-lg font-semibold mb-4">Profile Settings</h3>

			<div className="space-y-4">
				<div>
					<Label htmlFor="fullName">Full Name</Label>
					<Input
						id="fullName"
						defaultValue="Ali Pertama"
						className="mt-1"
					/>
				</div>

				<div>
					<Label htmlFor="username">Username</Label>
					<Input
						id="username"
						defaultValue="aliazerlyy"
						className="mt-1"
					/>
				</div>

				<div>
					<Label htmlFor="email">Email Address</Label>
					<Input
						id="email"
						defaultValue="ali@example.com"
						className="mt-1"
					/>
				</div>

				<div>
					<Label htmlFor="timezone">Timezone</Label>
					<select
						id="timezone"
						className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm"
						defaultValue="Asia/Jakarta"
					>
						<option value="Asia/Jakarta">
							Asia/Jakarta (GMT+7)
						</option>
						<option value="Asia/Singapore">
							Asia/Singapore (GMT+8)
						</option>
						<option value="Asia/Tokyo">Asia/Tokyo (GMT+9)</option>
						<option value="Australia/Sydney">
							Australia/Sydney (GMT+10)
						</option>
						<option value="Europe/London">
							Europe/London (GMT+0)
						</option>
						<option value="America/New_York">
							America/New_York (GMT-5)
						</option>
					</select>
				</div>

				<div>
					<Button className="bg-[#ff912c] hover:bg-[#e8821e]">
						Save Changes
					</Button>
				</div>
			</div>
		</div>
	);
};

export default GeneralComponent;
