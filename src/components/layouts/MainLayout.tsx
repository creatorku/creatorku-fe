
import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

interface MainLayoutProps {
  children: React.ReactNode;
  isAuthenticated?: boolean;
  userName?: string;
}

const MainLayout: React.FC<MainLayoutProps> = ({ 
  children, 
  isAuthenticated = false,
  userName = "User"
}) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar isAuthenticated={isAuthenticated} userName={userName} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
