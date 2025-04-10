
import React from 'react';
import { Container } from '@/components/ui/container';
import { BarChart3, Share2, Trophy } from 'lucide-react';

const features = [
  {
    name: 'Comprehensive Analytics',
    description: 'Connect your YouTube and Instagram accounts to get detailed insights about your performance.',
    icon: BarChart3,
  },
  {
    name: 'Professional Portfolio',
    description: 'Create beautiful, customizable portfolios to showcase your achievements to brands and partners.',
    icon: Trophy,
  },
  {
    name: 'Shareable Links',
    description: 'Generate unique links to your portfolio that you can share with potential collaborators.',
    icon: Share2,
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <div className="bg-gray-50 py-24">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to <span className="text-[#7573c0]">Succeed</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our platform provides all the tools content creators need to analyze their performance and impress brands.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.name} 
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="h-12 w-12 rounded-lg bg-[#ff912c]/10 flex items-center justify-center mb-6">
                <feature.icon className="h-6 w-6 text-[#ff912c]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.name}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default FeaturesSection;
