
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { ArrowLeft, ExternalLink, Youtube, Instagram } from 'lucide-react';

const Portfolio: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-4">
        <Container>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img 
                src="/lovable-uploads/fd65b7d4-40db-42e5-8efc-2465cb021b55.png" 
                alt="Creatorku Logo" 
                className="w-8 h-8 mr-2"
              />
              <span className="text-lg font-bold text-[#ff912c]">Creatorku</span>
            </div>
            <Button variant="outline" size="sm" asChild>
              <a href="/" target="_blank" className="flex items-center gap-1">
                <ExternalLink size={14} />
                <span>Visit Creatorku</span>
              </a>
            </Button>
          </div>
        </Container>
      </header>

      {/* Main Content */}
      <main className="py-8">
        <Container>
          {/* Profile Header */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-8">
            <div className="h-40 bg-gradient-to-r from-[#7573c0] to-[#ff912c] relative"></div>
            <div className="p-6 pb-8 relative">
              <div className="absolute -top-14 left-6 rounded-full border-4 border-white overflow-hidden bg-white shadow-md">
                <img 
                  src="/placeholder.svg" 
                  alt="Ali Pertama" 
                  className="w-28 h-28 object-cover"
                />
              </div>
              
              <div className="ml-36">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold">Ali Pertama</h1>
                    <p className="text-gray-500">@aliazerlyy</p>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
                    <span className="bg-[#ff912c]/10 text-[#ff912c] px-3 py-1 rounded-full text-sm font-medium">
                      Gaming
                    </span>
                    <span className="bg-[#7573c0]/10 text-[#7573c0] px-3 py-1 rounded-full text-sm font-medium">
                      Influencer
                    </span>
                    <span className="bg-red-500/10 text-red-500 px-3 py-1 rounded-full text-sm font-medium">
                      YouTube
                    </span>
                  </div>
                </div>
                
                <p className="text-gray-600 max-w-3xl">
                  Content creator specializing in gaming and entertainment. I create tutorials,
                  gameplay videos, and funny moments for my audience. Based in Jakarta, Indonesia.
                </p>
              </div>
            </div>
          </div>
          
          {/* Analytics Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* YouTube Analytics */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-red-500 p-2 rounded-full text-white">
                    <Youtube size={20} />
                  </div>
                  <h2 className="text-xl font-bold">YouTube Analytics</h2>
                </div>
                
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Total Views</p>
                    <p className="text-3xl font-bold">345,127</p>
                    <p className="text-xs text-green-500">+5.48% from last month</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Total Subscribers</p>
                    <p className="text-3xl font-bold">612</p>
                    <p className="text-xs text-green-500">+2.1% from last month</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Average Watch Time</p>
                    <p className="text-3xl font-bold">4:32</p>
                    <p className="text-xs text-red-500">-0.15% from last month</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Engagement Rate</p>
                    <p className="text-3xl font-bold">4.8%</p>
                    <p className="text-xs text-red-500">-0.3% from last month</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 border-t border-gray-100">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-center">
                  <div>
                    <p className="text-xs text-gray-500">Total Videos</p>
                    <p className="font-bold">178</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total Likes</p>
                    <p className="font-bold">24.5K</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total Comments</p>
                    <p className="font-bold">3.2K</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total Shares</p>
                    <p className="font-bold">1.7K</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Instagram Analytics - Not Connected */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 p-2 rounded-full text-white">
                    <Instagram size={20} />
                  </div>
                  <h2 className="text-xl font-bold text-gray-400">Instagram Analytics</h2>
                </div>
                
                <div className="min-h-[250px] flex items-center justify-center">
                  <div className="text-center max-w-xs mx-auto">
                    <p className="text-gray-500 mb-2">
                      Instagram account not connected yet.
                    </p>
                    <p className="text-sm text-gray-400 mb-4">
                      Analytics will appear here once Ali connects their Instagram account.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Demographics */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-8">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">Audience Demographics</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-base font-medium mb-3">Gender Distribution</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    {/* Simplified Chart Representation */}
                    <div className="relative h-6 bg-gray-200 rounded-full overflow-hidden mb-4">
                      <div className="absolute inset-0 bg-blue-400 rounded-l-full" style={{ width: '75%' }}></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div>
                        <span className="inline-block w-3 h-3 rounded-full bg-blue-400 mr-1"></span>
                        <span>Male (75%)</span>
                      </div>
                      <div>
                        <span className="inline-block w-3 h-3 rounded-full bg-pink-400 mr-1"></span>
                        <span>Female (25%)</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-base font-medium mb-3">Age Distribution</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    {/* Simplified Chart Representation */}
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <span className="w-16 text-xs">18-24</span>
                        <div className="relative flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-[#7573c0]" style={{ width: '34%' }}></div>
                        </div>
                        <span className="w-8 text-xs text-right">34%</span>
                      </div>
                      <div className="flex items-center">
                        <span className="w-16 text-xs">25-34</span>
                        <div className="relative flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-[#7573c0]" style={{ width: '30%' }}></div>
                        </div>
                        <span className="w-8 text-xs text-right">30%</span>
                      </div>
                      <div className="flex items-center">
                        <span className="w-16 text-xs">35-44</span>
                        <div className="relative flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-[#7573c0]" style={{ width: '20%' }}></div>
                        </div>
                        <span className="w-8 text-xs text-right">20%</span>
                      </div>
                      <div className="flex items-center">
                        <span className="w-16 text-xs">45+</span>
                        <div className="relative flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-[#7573c0]" style={{ width: '16%' }}></div>
                        </div>
                        <span className="w-8 text-xs text-right">16%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-base font-medium mb-3">Top Countries</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-xs text-gray-500">
                          <th className="pb-2">Country</th>
                          <th className="pb-2">Viewers</th>
                          <th className="pb-2">Percentage</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="py-1">Indonesia</td>
                          <td>320,000</td>
                          <td>93.6%</td>
                        </tr>
                        <tr>
                          <td className="py-1">Malaysia</td>
                          <td>15,000</td>
                          <td>4.4%</td>
                        </tr>
                        <tr>
                          <td className="py-1">Singapore</td>
                          <td>5,000</td>
                          <td>1.5%</td>
                        </tr>
                        <tr>
                          <td className="py-1">United States</td>
                          <td>2,500</td>
                          <td>0.5%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-base font-medium mb-3">Top Cities</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-xs text-gray-500">
                          <th className="pb-2">City</th>
                          <th className="pb-2">Percentage</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="py-1">Jakarta</td>
                          <td>30%</td>
                        </tr>
                        <tr>
                          <td className="py-1">Surabaya</td>
                          <td>15%</td>
                        </tr>
                        <tr>
                          <td className="py-1">Bandung</td>
                          <td>12%</td>
                        </tr>
                        <tr>
                          <td className="py-1">Semarang</td>
                          <td>10%</td>
                        </tr>
                        <tr>
                          <td className="py-1">Medan</td>
                          <td>8%</td>
                        </tr>
                        <tr>
                          <td className="py-1">Makassar</td>
                          <td>6%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact/Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white rounded-xl shadow-sm overflow-hidden p-6">
            <div>
              <h3 className="text-lg font-medium mb-1">Interested in collaborating?</h3>
              <p className="text-gray-500">
                Contact Ali for business inquiries and collaboration opportunities.
              </p>
            </div>
            <Button className="bg-[#ff912c] hover:bg-[#e8821e] mt-4 sm:mt-0">
              Contact Creator
            </Button>
          </div>
        </Container>
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-4 mt-8">
        <Container>
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-gray-500 mb-2 sm:mb-0">
              © {new Date().getFullYear()} Creatorku. All rights reserved.
            </p>
            <div className="flex items-center">
              <Link to="/" className="text-sm text-gray-500 hover:text-[#ff912c]">
                <ArrowLeft size={14} className="inline mr-1" />
                Back to Creatorku
              </Link>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
};

export default Portfolio;
