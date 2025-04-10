
import React from 'react';
import { Link } from 'react-router-dom';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  authType: 'login' | 'register';
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ 
  children, 
  title, 
  subtitle,
  authType
}) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left panel: Branding */}
      <div className="bg-brand-purple hidden md:flex md:w-1/2 p-8 flex-col justify-between">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="/lovable-uploads/fd65b7d4-40db-42e5-8efc-2465cb021b55.png" 
              alt="Creatorku Logo" 
              className="w-12 h-12"
            />
            <span className="text-2xl font-bold text-white">Creatorku</span>
          </Link>
        </div>
        
        <div className="max-w-md">
          <h2 className="text-3xl font-bold text-white mb-4">
            Turn your social media metrics into a professional portfolio
          </h2>
          <p className="text-purple-200">
            Join content creators who use Creatorku to analyze their performance and create impressive digital portfolios for brand partnerships.
          </p>
        </div>
        
        <div className="text-purple-200 text-sm">
          © 2025 Creatorku. All rights reserved.
        </div>
      </div>
      
      {/* Right panel: Auth form */}
      <div className="bg-white md:w-1/2 p-8 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto">
          {/* Mobile logo */}
          <div className="md:hidden flex justify-center mb-8">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="/lovable-uploads/fd65b7d4-40db-42e5-8efc-2465cb021b55.png" 
                alt="Creatorku Logo" 
                className="w-12 h-12"
              />
              <span className="text-2xl font-bold text-brand-orange">Creatorku</span>
            </Link>
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-gray-600 mb-8">{subtitle}</p>
          
          {children}
          
          <div className="mt-6 text-center text-sm text-gray-600">
            {authType === 'login' ? (
              <>
                Don't have an account?{' '}
                <Link to="/register" className="text-brand-orange hover:underline">
                  Sign up
                </Link>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <Link to="/login" className="text-brand-orange hover:underline">
                  Sign in
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
