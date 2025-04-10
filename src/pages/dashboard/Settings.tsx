
import React from 'react';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Globe, 
  HelpCircle, 
  Languages, 
  Lock, 
  Mail, 
  Plus,
  Shield,
  Bell,
  Trash2
} from 'lucide-react';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const Settings: React.FC = () => {
  return (
    <DashboardLayout userName="Ali Pertama">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Settings</h2>
        <p className="text-gray-600">Manage your account preferences and settings.</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="language">Language</TabsTrigger>
          <TabsTrigger value="help">Help & FAQ</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <div className="card-wrapper">
            <h3 className="text-lg font-semibold mb-4">Profile Settings</h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" defaultValue="Ali Pertama" className="mt-1" />
              </div>
              
              <div>
                <Label htmlFor="username">Username</Label>
                <Input id="username" defaultValue="aliazerlyy" className="mt-1" />
              </div>
              
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" defaultValue="ali@example.com" className="mt-1" />
              </div>
              
              <div>
                <Label htmlFor="timezone">Timezone</Label>
                <select 
                  id="timezone" 
                  className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm"
                  defaultValue="Asia/Jakarta"
                >
                  <option value="Asia/Jakarta">Asia/Jakarta (GMT+7)</option>
                  <option value="Asia/Singapore">Asia/Singapore (GMT+8)</option>
                  <option value="Asia/Tokyo">Asia/Tokyo (GMT+9)</option>
                  <option value="Australia/Sydney">Australia/Sydney (GMT+10)</option>
                  <option value="Europe/London">Europe/London (GMT+0)</option>
                  <option value="America/New_York">America/New_York (GMT-5)</option>
                </select>
              </div>
              
              <div>
                <Button className="bg-[#ff912c] hover:bg-[#e8821e]">
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="account" className="space-y-6">
          <div className="card-wrapper">
            <h3 className="text-lg font-semibold mb-4">Account Security</h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input id="currentPassword" type="password" className="mt-1" />
              </div>
              
              <div>
                <Label htmlFor="newPassword">New Password</Label>
                <Input id="newPassword" type="password" className="mt-1" />
              </div>
              
              <div>
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input id="confirmPassword" type="password" className="mt-1" />
              </div>
              
              <div>
                <Button className="gap-2">
                  <Lock size={16} />
                  Change Password
                </Button>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="text-base font-medium mb-2">Connected Accounts</h4>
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
                      <p className="text-xs text-gray-500">Connected as ali@gmail.com</p>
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
                      <p className="text-xs text-gray-500">Not connected</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Connect
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="text-base font-medium text-red-500 mb-2">Danger Zone</h4>
              <p className="text-sm text-gray-600 mb-4">
                Once you delete your account, there is no going back. Please be certain.
              </p>
              <Button variant="destructive" className="gap-2">
                <Trash2 size={16} />
                Delete Account
              </Button>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="notifications" className="space-y-6">
          <div className="card-wrapper">
            <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-base font-medium mb-3">Email Notifications</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Platform Updates</p>
                      <p className="text-sm text-gray-500">Get notified about new features and updates</p>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Social Connection Alerts</p>
                      <p className="text-sm text-gray-500">Get notified when your social accounts need reconnection</p>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Marketing Emails</p>
                      <p className="text-sm text-gray-500">Receive promotional offers and news</p>
                    </div>
                    <input type="checkbox" className="h-4 w-4" />
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-base font-medium mb-3">In-App Notifications</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Analytics Updates</p>
                      <p className="text-sm text-gray-500">Get notified about significant changes in your analytics</p>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Portfolio Views</p>
                      <p className="text-sm text-gray-500">Get notified when someone views your portfolio</p>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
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
        </TabsContent>
        
        <TabsContent value="language" className="space-y-6">
          <div className="card-wrapper">
            <h3 className="text-lg font-semibold mb-4">Language & Localization</h3>
            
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
        </TabsContent>
        
        <TabsContent value="help" className="space-y-6">
          <div className="card-wrapper">
            <h3 className="text-lg font-semibold mb-4">Help & Frequently Asked Questions</h3>
            
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                <h4 className="font-medium mb-2">Frequently Asked Questions</h4>
                
                <div className="space-y-4">
                  <div>
                    <p className="font-medium">How do I connect my YouTube channel?</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Go to Dashboard {'>'} Profile, then click on the "Connect" button next to YouTube. Follow the OAuth process to authorize Creatorku to access your channel data.
                    </p>
                  </div>
                  
                  <div>
                    <p className="font-medium">How often is my analytics data updated?</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Your analytics data is refreshed every 24 hours. The last update time is shown on your dashboard.
                    </p>
                  </div>
                  
                  <div>
                    <p className="font-medium">Can I customize my portfolio appearance?</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Yes, you can customize the appearance of your portfolio from the Digital Portfolio page. You can change colors, layout, and which metrics to display.
                    </p>
                  </div>
                  
                  <div>
                    <p className="font-medium">Is my data secure?</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Yes, we take security seriously. Your data is encrypted and stored securely. We only access the data necessary to provide our services and never share it with third parties.
                    </p>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Contact Support</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Can't find an answer to your question? Contact our support team.
                </p>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" className="mt-1" placeholder="Briefly describe your issue" />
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
                    <h4 className="font-medium text-blue-700">Privacy & Data</h4>
                    <p className="text-sm text-blue-600 mt-1">
                      Learn more about how we handle your data in our <a href="#" className="underline">Privacy Policy</a> and <a href="#" className="underline">Terms of Service</a>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default Settings;
