
import React, { useState } from 'react';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, FileText, Share2, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const DigitalPortfolio: React.FC = () => {
  const { toast } = useToast();
  const [portfolioLink, setPortfolioLink] = useState('https://creatorku.com/p/aliazerlyy');
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(portfolioLink)
      .then(() => {
        toast({
          title: "Link copied",
          description: "Portfolio link has been copied to clipboard"
        });
      })
      .catch((err) => {
        toast({
          title: "Failed to copy",
          description: "Could not copy link to clipboard",
          variant: "destructive"
        });
      });
  };

  return (
    <DashboardLayout userName="Ali Pertama">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Digital Portfolio</h2>
        <p className="text-gray-600">Create and manage your professional creator portfolio.</p>
      </div>

      <Tabs defaultValue="editor" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="editor">Portfolio Editor</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="share">Share Portfolio</TabsTrigger>
        </TabsList>

        <TabsContent value="editor" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-wrapper">
              <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="creatorName">Creator Name</Label>
                  <Input id="creatorName" defaultValue="Ali Pertama" className="mt-1" />
                </div>
                
                <div>
                  <Label htmlFor="username">Username</Label>
                  <Input id="username" defaultValue="aliazerlyy" className="mt-1" />
                </div>
                
                <div>
                  <Label htmlFor="tagline">Tagline</Label>
                  <Input id="tagline" defaultValue="Gaming Content Creator & Influencer" className="mt-1" />
                </div>
                
                <div>
                  <Label htmlFor="bio">Bio</Label>
                  <textarea 
                    id="bio" 
                    rows={4} 
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    defaultValue="Content creator specializing in gaming and entertainment. I create tutorials, gameplay videos, and funny moments for my audience."
                  />
                </div>
              </div>
            </div>
            
            <div className="card-wrapper">
              <h3 className="text-lg font-semibold mb-4">Connected Platforms</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-3 border rounded-md bg-gray-50">
                  <div className="bg-red-500 p-1.5 rounded-full text-white mt-1">
                    <FileText size={16} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">YouTube</span>
                      <div className="flex items-center text-sm text-green-600">
                        <span>Connected</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Show YouTube analytics in your portfolio</p>
                    <div className="mt-3 space-x-2">
                      <Button variant="outline" size="sm">
                        <input type="checkbox" className="mr-2" defaultChecked />
                        Include Views
                      </Button>
                      <Button variant="outline" size="sm">
                        <input type="checkbox" className="mr-2" defaultChecked />
                        Include Demographics
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-3 border rounded-md bg-gray-50">
                  <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 p-1.5 rounded-full text-white mt-1">
                    <FileText size={16} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">Instagram</span>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>Not Connected</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Connect your Instagram to display statistics</p>
                    <div className="mt-3">
                      <Button variant="outline" size="sm">
                        Connect Instagram
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <Button className="w-full bg-[#ff912c] hover:bg-[#e8821e]">
                  Save Portfolio Settings
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="preview" className="space-y-6">
          <div className="card-wrapper">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Portfolio Preview</h3>
              <Button variant="outline" size="sm" className="gap-2">
                <Eye size={16} />
                View Full Page
              </Button>
            </div>
            
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-100 p-4 flex justify-between items-center border-b">
                <div className="flex items-center gap-2">
                  <img 
                    src="/lovable-uploads/fd65b7d4-40db-42e5-8efc-2465cb021b55.png" 
                    alt="Creatorku Logo" 
                    className="w-5 h-5"
                  />
                  <span className="text-sm font-medium">Portfolio Preview</span>
                </div>
                <Button variant="ghost" size="sm">
                  <span className="sr-only">Close</span>
                  <FileText size={16} />
                </Button>
              </div>
              
              <div className="bg-white p-6 min-h-[400px] flex flex-col items-center justify-center text-center">
                <img 
                  src="/placeholder.svg" 
                  alt="Ali Pertama" 
                  className="rounded-full w-24 h-24 object-cover border-4 border-white shadow-md mb-4"
                />
                <h2 className="text-2xl font-bold mb-1">Ali Pertama</h2>
                <p className="text-gray-500 mb-2">@aliazerlyy</p>
                <p className="text-sm text-gray-600 max-w-md mb-6">
                  Gaming Content Creator & Influencer
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <h3 className="font-medium mb-2 text-red-500 flex items-center gap-2">
                      YouTube Analytics
                    </h3>
                    <div className="flex justify-between">
                      <div>
                        <p className="text-xs text-gray-500">Total Views</p>
                        <p className="text-xl font-bold">345,127</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Subscribers</p>
                        <p className="text-xl font-bold">612</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <h3 className="font-medium mb-2 text-gray-400 flex items-center gap-2">
                      Instagram Analytics
                    </h3>
                    <div className="flex justify-between">
                      <div>
                        <p className="text-xs text-gray-500">Not connected</p>
                        <p className="text-xl font-bold text-gray-300">--</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">&nbsp;</p>
                        <p className="text-xl font-bold text-gray-300">--</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="share" className="space-y-6">
          <div className="card-wrapper">
            <h3 className="text-lg font-semibold mb-4">Share Your Portfolio</h3>
            
            <div className="space-y-6">
              <div>
                <Label htmlFor="portfolioLink">Your Custom Portfolio Link</Label>
                <div className="flex mt-1 gap-2">
                  <Input 
                    id="portfolioLink" 
                    value={portfolioLink}
                    onChange={(e) => setPortfolioLink(e.target.value)}
                    readOnly
                  />
                  <Button onClick={copyToClipboard} className="gap-2 bg-[#7573c0] hover:bg-[#6563b0]">
                    <Copy size={16} />
                    Copy
                  </Button>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Anyone with this link can view your portfolio without needing to sign in.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <h4 className="font-medium mb-2">Share Directly</h4>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Share2 size={16} />
                    Email
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Share2 size={16} />
                    Twitter
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Share2 size={16} />
                    LinkedIn
                  </Button>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Portfolio Privacy</h4>
                <div className="flex items-center gap-2">
                  <input type="radio" id="public" name="privacy" defaultChecked />
                  <Label htmlFor="public">Public - Anyone with the link can view</Label>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <input type="radio" id="private" name="privacy" />
                  <Label htmlFor="private">Private - Only you can view</Label>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default DigitalPortfolio;
