import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, HelpCircle, Shield } from "lucide-react";

const HelpComponent: React.FC = () => {
	return (
		<div className="card-wrapper">
			<h3 className="text-lg font-semibold mb-4">
				Help & Frequently Asked Questions
			</h3>

			<div className="space-y-6">
				<div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
					<h4 className="font-medium mb-2">
						Frequently Asked Questions
					</h4>

					<div className="space-y-4">
						<div>
							<p className="font-medium">
								How do I connect my YouTube channel?
							</p>
							<p className="text-sm text-gray-600 mt-1">
								Go to Dashboard {">"} Profile, then click on the
								"Connect" button next to YouTube. Follow the
								OAuth process to authorize Creatorku to access
								your channel data.
							</p>
						</div>

						<div>
							<p className="font-medium">
								How often is my analytics data updated?
							</p>
							<p className="text-sm text-gray-600 mt-1">
								Your analytics data is refreshed every 24 hours.
								The last update time is shown on your dashboard.
							</p>
						</div>

						<div>
							<p className="font-medium">
								Can I customize my portfolio appearance?
							</p>
							<p className="text-sm text-gray-600 mt-1">
								Yes, you can customize the appearance of your
								portfolio from the Digital Portfolio page. You
								can change colors, layout, and which metrics to
								display.
							</p>
						</div>

						<div>
							<p className="font-medium">Is my data secure?</p>
							<p className="text-sm text-gray-600 mt-1">
								Yes, we take security seriously. Your data is
								encrypted and stored securely. We only access
								the data necessary to provide our services and
								never share it with third parties.
							</p>
						</div>
					</div>
				</div>

				<div>
					<h4 className="font-medium mb-3">Contact Support</h4>
					<p className="text-sm text-gray-600 mb-4">
						Can't find an answer to your question? Contact our
						support team.
					</p>

					<div className="space-y-4">
						<div>
							<Label htmlFor="subject">Subject</Label>
							<Input
								id="subject"
								className="mt-1"
								placeholder="Briefly describe your issue"
							/>
						</div>

						<div>
							<Label htmlFor="message">Message</Label>
							<textarea
								id="message"
								rows={4}
								className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"
								placeholder="Please provide as much detail as possible..."
							/>
						</div>

						<div className="flex gap-3">
							<Button className="gap-2 bg-[#ff912c] hover:bg-[#e8821e]">
								<Mail size={16} />
								Send Message
							</Button>
							<Button variant="outline" className="gap-2">
								<HelpCircle size={16} />
								Visit Help Center
							</Button>
						</div>
					</div>
				</div>

				<div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
					<div className="flex items-start gap-3">
						<Shield className="text-blue-500 mt-1" size={20} />
						<div>
							<h4 className="font-medium text-blue-700">
								Privacy & Data
							</h4>
							<p className="text-sm text-blue-600 mt-1">
								Learn more about how we handle your data in our{" "}
								<a href="#" className="underline">
									Privacy Policy
								</a>{" "}
								and{" "}
								<a href="#" className="underline">
									Terms of Service
								</a>
								.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default HelpComponent;
