
import React from 'react';
import { ArrowUpRight, ArrowDownRight, Eye, Users, Video, Zap, BarChart3, TrendingUp } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change: number;
  type: 'views' | 'subscribers' | 'videos' | 'audience' | 'engagement' | 'growth';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, type }) => {
  const isPositive = change >= 0;
  
  const getIcon = () => {
    switch (type) {
      case 'views':
        return <Eye size={24} className="text-white" />;
      case 'subscribers':
        return <Users size={24} className="text-white" />;
      case 'videos':
        return <Video size={24} className="text-white" />;
      case 'audience':
        return <Users size={24} className="text-white" />;
      case 'engagement':
        return <BarChart3 size={24} className="text-white" />;
      case 'growth':
        return <TrendingUp size={24} className="text-white" />;
      default:
        return <Eye size={24} className="text-white" />;
    }
  };
  
  return (
    <div className="stat-card">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="metric-title">{title}</h3>
          <p className="metric-value">{value}</p>
          <div className={`metric-change ${isPositive ? 'metric-positive' : 'metric-negative'}`}>
            <span className="flex items-center">
              {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
              {isPositive ? '+' : ''}{change}% Since last 7 days.
            </span>
          </div>
        </div>
        <div className="bg-white/20 p-3 rounded-full">
          {getIcon()}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
