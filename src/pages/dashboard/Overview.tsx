
import React from 'react';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import StatCard from '@/components/dashboard/StatCard';
import DemographicsChart from '@/components/dashboard/DemographicsChart';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, LineChart, PieChart, Zap } from 'lucide-react';

const Overview: React.FC = () => {
  // Mock data for the overview charts
  const platformData = [
    { name: 'YouTube', value: 75, color: '#FF0000' },
    { name: 'Instagram', value: 25, color: '#833AB4' },
  ];
  
  const engagementData = [
    { name: 'Jan', value: 40 },
    { name: 'Feb', value: 35 },
    { name: 'Mar', value: 50 },
    { name: 'Apr', value: 65 },
    { name: 'May', value: 55 },
    { name: 'Jun', value: 80 },
  ];
  
  const growthData = [
    { name: 'Jan', value: 120 },
    { name: 'Feb', value: 145 },
    { name: 'Mar', value: 160 },
    { name: 'Apr', value: 190 },
    { name: 'May', value: 210 },
    { name: 'Jun', value: 270 },
  ];
  
  return (
    <DashboardLayout userName="Ali Pertama">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Dashboard Overview</h2>
        <p className="text-gray-600">Get a snapshot of your performance across all connected platforms.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          title="Total Audience" 
          value="1,243" 
          change={8.1} 
          type="audience" 
        />
        <StatCard 
          title="Total Engagement" 
          value="25.4K" 
          change={12.3} 
          type="engagement" 
        />
        <StatCard 
          title="Overall Growth" 
          value="5.2%" 
          change={3.7} 
          type="growth" 
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="card-wrapper h-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Audience Growth</h3>
              <select className="text-sm border rounded p-1">
                <option>Last 6 months</option>
                <option>Last 3 months</option>
                <option>Last year</option>
              </select>
            </div>
            <DemographicsChart 
              title="" 
              type="bar" 
              data={growthData} 
              hideTitle={true}
            />
          </div>
        </div>
        
        <div>
          <div className="card-wrapper h-full">
            <h3 className="text-lg font-semibold mb-4">Platform Distribution</h3>
            <DemographicsChart 
              title="" 
              type="pie" 
              data={platformData} 
              hideTitle={true}
            />
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <span className="inline-block w-3 h-3 rounded-full bg-red-500 mr-2"></span>
                  <span>YouTube</span>
                </div>
                <span className="font-medium">75%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <span className="inline-block w-3 h-3 rounded-full bg-purple-500 mr-2"></span>
                  <span>Instagram</span>
                </div>
                <span className="font-medium">25%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="card-wrapper">
            <h3 className="text-lg font-semibold mb-4">Platform Analytics</h3>
            <Tabs defaultValue="youtube">
              <TabsList className="mb-4">
                <TabsTrigger value="youtube">YouTube</TabsTrigger>
                <TabsTrigger value="instagram">Instagram</TabsTrigger>
              </TabsList>
              
              <TabsContent value="youtube" className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500">Views</p>
                    <p className="text-xl font-bold">345,127</p>
                    <p className="text-xs text-green-500 flex items-center mt-1">
                      <Zap size={12} className="mr-1" />
                      +5.48% from last month
                    </p>
                  </div>
                  
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500">Subscribers</p>
                    <p className="text-xl font-bold">612</p>
                    <p className="text-xs text-green-500 flex items-center mt-1">
                      <Zap size={12} className="mr-1" />
                      +2.1% from last month
                    </p>
                  </div>
                  
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500">Engagement Rate</p>
                    <p className="text-xl font-bold">4.8%</p>
                    <p className="text-xs text-red-500 flex items-center mt-1">
                      <Zap size={12} className="mr-1" />
                      -0.3% from last month
                    </p>
                  </div>
                </div>
                
                <Link to="/dashboard" className="flex items-center text-sm text-[#7573c0] hover:underline">
                  View detailed YouTube analytics
                  <ArrowRight size={14} className="ml-1" />
                </Link>
              </TabsContent>
              
              <TabsContent value="instagram" className="space-y-4">
                <div className="flex flex-col items-center justify-center py-6 text-center">
                  <div className="bg-gray-100 p-4 rounded-full mb-2">
                    <ExternalLink size={24} className="text-gray-400" />
                  </div>
                  <h4 className="text-lg font-medium mb-1">Connect Instagram</h4>
                  <p className="text-gray-500 max-w-xs mb-4">
                    Connect your Instagram account to view detailed analytics and metrics
                  </p>
                  <Button className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 hover:opacity-90">
                    Connect Account
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
        
        <div>
          <div className="card-wrapper h-full">
            <h3 className="text-lg font-semibold mb-4">Recent Engagement</h3>
            <DemographicsChart 
              title="" 
              type="line" 
              data={engagementData} 
              hideTitle={true}
            />
            <div className="mt-4 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">30-day Average</p>
                <p className="text-lg font-bold">54.17%</p>
              </div>
              <Link to="/dashboard/digital-portfolio" className="text-sm text-[#7573c0] hover:underline flex items-center">
                Update portfolio
                <ArrowRight size={14} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card-wrapper">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Digital Portfolio Status</h3>
          <Button variant="outline" size="sm" asChild>
            <Link to="/dashboard/digital-portfolio">
              Edit Portfolio
            </Link>
          </Button>
        </div>
        
        <div className="bg-gray-50 border border-gray-100 rounded-lg p-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-medium">Public Portfolio</h4>
              <p className="text-sm text-gray-600">
                Your portfolio is live and publicly accessible.
              </p>
              <p className="text-xs mt-1">
                <span className="text-green-500">●</span> Last updated: 2 days ago
              </p>
            </div>
            
            <div className="sm:text-right">
              <p className="text-sm text-gray-500">Share Link</p>
              <p className="text-sm font-medium">creatorku.com/p/aliazerlyy</p>
              <Link to="/dashboard/digital-portfolio?tab=share" className="text-xs text-[#7573c0] hover:underline flex items-center mt-1 sm:justify-end">
                Share portfolio
                <ArrowRight size={12} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Overview;
