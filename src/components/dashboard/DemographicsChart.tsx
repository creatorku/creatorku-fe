
import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Legend, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  LineChart,
  Line
} from 'recharts';

interface PieChartData {
  name: string;
  value: number;
  color: string;
}

interface BarChartData {
  name: string;
  value: number;
}

interface DemographicsChartProps {
  title: string;
  type: 'pie' | 'bar' | 'line';
  data: PieChartData[] | BarChartData[];
  hideTitle?: boolean;
}

const DemographicsChart: React.FC<DemographicsChartProps> = ({ title, type, data, hideTitle = false }) => {
  const renderPieChart = () => {
    const pieData = data as PieChartData[];
    
    return (
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Legend 
            layout="vertical" 
            verticalAlign="middle" 
            align="right"
            payload={
              pieData.map(item => ({
                value: item.name,
                type: 'circle',
                color: item.color,
              }))
            }
          />
        </PieChart>
      </ResponsiveContainer>
    );
  };
  
  const renderBarChart = () => {
    const barData = data as BarChartData[];
    
    return (
      <ResponsiveContainer width="100%" height={350}>
        <BarChart
          data={barData}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 50, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
          <XAxis type="number" />
          <YAxis type="category" dataKey="name" width={100} />
          <Tooltip />
          <Bar 
            dataKey="value" 
            fill="#7573c0" 
            radius={[0, 4, 4, 0]} 
          />
        </BarChart>
      </ResponsiveContainer>
    );
  };
  
  const renderLineChart = () => {
    const lineData = data as BarChartData[];
    
    return (
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={lineData}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#7573c0" 
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    );
  };
  
  return (
    <div className="card-wrapper">
      {!hideTitle && <h3 className="text-xl font-semibold mb-6">{title}</h3>}
      {type === 'pie' ? renderPieChart() : 
       type === 'line' ? renderLineChart() : renderBarChart()}
    </div>
  );
};

export default DemographicsChart;
