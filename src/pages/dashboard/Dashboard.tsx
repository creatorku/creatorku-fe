
import React from 'react';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import StatCard from '@/components/dashboard/StatCard';
import DemographicsChart from '@/components/dashboard/DemographicsChart';

const Dashboard: React.FC = () => {
  // Mock data for the charts
  const genderData = [
    { name: 'Male', value: 75, color: '#74C0FC' },
    { name: 'Female', value: 25, color: '#FF8ED4' },
  ];
  
  const ageData = [
    { name: 'age18-24', value: 34 },
    { name: 'age25-34', value: 30 },
    { name: 'age35-44', value: 20 },
    { name: 'age45-54', value: 8 },
    { name: 'age13-17', value: 6 },
    { name: 'age55-64', value: 1.5 },
    { name: 'age65+', value: 0.5 },
  ];
  
  const cityData = [
    { name: 'Jakarta', value: 30 },
    { name: 'Surabaya', value: 15 },
    { name: 'Bandung', value: 12 },
    { name: 'Kota Semarang', value: 10 },
    { name: 'Medan', value: 8 },
    { name: 'Makassar', value: 6 },
  ];
  
  const countryData = [
    { name: 'ID', value: 320000 },
    { name: 'MY', value: 15000 },
    { name: 'SG', value: 5000 },
    { name: 'US', value: 2500 },
  ];
  
  return (
    <DashboardLayout userName="Ali Pertama">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Welcome back, Ali!</h2>
        <p className="text-gray-600">Here's what's happening with your social media platforms.</p>
      </div>
      
      <div className="flex items-center mb-6">
        <div className="bg-red-500 p-2 rounded mr-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M23.5 6.507a2.786 2.786 0 0 0-1.977-1.976C19.777 4 12 4 12 4s-7.776 0-9.523.523A2.786 2.786 0 0 0 .5 6.507C0 8.254 0 12 0 12s0 3.746.5 5.493a2.786 2.786 0 0 0 1.977 1.976C4.223 20 12 20 12 20s7.776 0 9.523-.523a2.786 2.786 0 0 0 1.977-1.976C24 15.746 24 12 24 12s0-3.746-.5-5.493z"/>
            <path d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="#FF0000"/>
          </svg>
        </div>
        <h3 className="text-xl font-bold">YouTube</h3>
        <span className="ml-auto text-sm text-gray-500">Last updated: 30-06-2025 07:00</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          title="Total Views" 
          value="345,127" 
          change={5.48} 
          type="views" 
        />
        <StatCard 
          title="Subscribers" 
          value="612" 
          change={5.48} 
          type="subscribers" 
        />
        <StatCard 
          title="Total Videos" 
          value="178" 
          change={5.48} 
          type="videos" 
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <DemographicsChart 
          title="Gender Demographics" 
          type="pie" 
          data={genderData} 
        />
        <DemographicsChart 
          title="Age Demographics" 
          type="bar" 
          data={ageData} 
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DemographicsChart 
          title="City Demographics" 
          type="bar" 
          data={cityData} 
        />
        <DemographicsChart 
          title="Country Demographics" 
          type="bar" 
          data={countryData} 
        />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
