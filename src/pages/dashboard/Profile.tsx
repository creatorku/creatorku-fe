
import React from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Instagram, Youtube, FileEdit, Eye } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <DashboardLayout userName="Ali Pertama">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile info card */}
        <div className="lg:col-span-1">
          <div className="card-wrapper flex flex-col items-center text-center">
            <div className="relative mb-4">
              <img 
                src="/placeholder.svg" 
                alt="Ali Pertama" 
                className="rounded-full w-32 h-32 object-cover border-4 border-white shadow-md"
              />
            </div>
            
            <h2 className="text-2xl font-bold mb-1">Ali Pertama</h2>
            <p className="text-gray-500 mb-4">@aliazerlyy</p>
            
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              <span className="bg-brand-orange/10 text-brand-orange px-3 py-1 rounded-full text-sm font-medium">
                Gaming
              </span>
              <span className="bg-brand-purple/10 text-brand-purple px-3 py-1 rounded-full text-sm font-medium">
                Influencer
              </span>
              <span className="bg-red-500/10 text-red-500 px-3 py-1 rounded-full text-sm font-medium">
                YouTube
              </span>
            </div>
            
            <p className="text-gray-600 mb-6">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint suscipit nobis excepturi, eligendi temporibus amet unde natus ab harum hic molestiae velit fugit similique magni repellat, est dolor quam iusto officiis optio quasi dolore.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <Button className="flex-1 bg-brand-orange hover:bg-brand-orange/90" asChild>
                <Link to="/dashboard/profile/edit" className="inline-flex items-center">
                  <FileEdit className="mr-2 h-4 w-4" />
                  Edit Profile
                </Link>
              </Button>
              <Button variant="outline" className="flex-1" asChild>
                <Link to="/dashboard/portfolio" className="inline-flex items-center">
                  <Eye className="mr-2 h-4 w-4" />
                  Preview Resume
                </Link>
              </Button>
            </div>
          </div>
          
          {/* Connected platforms card */}
          <div className="card-wrapper mt-6">
            <h3 className="text-xl font-semibold mb-4">Connected Platforms</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-red-500 p-1.5 rounded-full text-white">
                    <Youtube size={20} />
                  </div>
                  <span className="text-orange-500 font-medium">IndoStreamerLive</span>
                </div>
                <Button variant="outline" size="sm" className="text-xs">
                  Disconnect
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 p-1.5 rounded-full text-white">
                    <Instagram size={20} />
                  </div>
                  <span className="text-gray-400">Not Connected</span>
                </div>
                <Button variant="outline" size="sm" className="text-xs">
                  Connect
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Stats preview */}
        <div className="lg:col-span-2">
          <div className="card-wrapper">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Analytics Overview</h3>
              <span className="text-sm text-gray-500">Last 30 days</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-red-500 p-1.5 rounded-full text-white">
                    <Youtube size={16} />
                  </div>
                  <span className="font-medium">YouTube</span>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-gray-500 text-sm">Total Views</p>
                    <p className="text-2xl font-bold">345,127</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-500 text-sm">Subscribers</p>
                    <p className="text-2xl font-bold">612</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 p-1.5 rounded-full text-white">
                    <Instagram size={16} />
                  </div>
                  <span className="font-medium">Instagram</span>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-gray-500 text-sm">Total Likes</p>
                    <p className="text-2xl font-bold text-gray-400">--</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-500 text-sm">Followers</p>
                    <p className="text-2xl font-bold text-gray-400">--</p>
                  </div>
                </div>
              </div>
            </div>
            
            <h4 className="font-semibold mb-3">Portfolio Preview</h4>
            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 mb-6">
              <p className="text-gray-600 text-sm italic">
                Your digital portfolio will showcase your profile information and analytics from connected platforms in a professionally designed format.
              </p>
            </div>
            
            <h4 className="font-semibold mb-3">Shareable Link</h4>
            <div className="flex items-center gap-3">
              <input 
                type="text" 
                value="https://creatorku.com/p/aliazerlyy" 
                readOnly
                className="flex-1 rounded-md border border-gray-300 py-2 px-3 text-sm bg-gray-50"
              />
              <Button className="bg-brand-purple hover:bg-brand-purple/90">
                Copy Link
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
