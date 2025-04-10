
import React from 'react';
import { BarChart3, PieChart, FileText, Share2, Lock, Zap } from 'lucide-react';

const features = [
  {
    title: 'Advanced Analytics',
    description: 'Get comprehensive insights into your social media performance across platforms.',
    icon: BarChart3
  },
  {
    title: 'Audience Demographics',
    description: 'Understand your audience with detailed demographic breakdowns and visualizations.',
    icon: PieChart
  },
  {
    title: 'Digital Portfolio',
    description: 'Create beautiful, shareable portfolios showcasing your content creator metrics.',
    icon: FileText
  },
  {
    title: 'Easy Sharing',
    description: 'Share your analytics and portfolio with potential partners through custom links.',
    icon: Share2
  },
  {
    title: 'Secure Data',
    description: 'Your social media data is securely stored and only accessible to you.',
    icon: Lock
  },
  {
    title: 'Real-time Updates',
    description: 'Stay up-to-date with real-time analytics and performance metrics.',
    icon: Zap
  }
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 px-4 md:px-8 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Connect your social media accounts and let the application to create the analytics reports for you.
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ullam impedit, cupiditate dolor, libero possimus eveniet laborum voluptates laboriosam a dolore beatae hic, alias facilis rerum officia molestias expedita illo animi!
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            
            return (
              <div 
                key={index} 
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100"
              >
                <div className="h-12 w-12 rounded-full bg-brand-orange/10 flex items-center justify-center mb-6">
                  <Icon size={24} className="text-brand-orange" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
