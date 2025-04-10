
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img 
                src="/lovable-uploads/fd65b7d4-40db-42e5-8efc-2465cb021b55.png" 
                alt="Creatorku Logo" 
                className="w-10 h-10"
              />
              <span className="text-xl font-bold text-brand-orange">Creatorku</span>
            </div>
            <p className="text-gray-600 text-sm">
              Powerful analytics and portfolio tools for content creators.
            </p>
          </div>
          
          <div className="col-span-1">
            <h3 className="font-medium text-gray-900 mb-4">Product</h3>
            <ul className="space-y-2">
              <li><Link to="/features" className="text-gray-600 hover:text-brand-orange transition-colors text-sm">Features</Link></li>
              <li><Link to="/pricing" className="text-gray-600 hover:text-brand-orange transition-colors text-sm">Pricing</Link></li>
              <li><Link to="/demo" className="text-gray-600 hover:text-brand-orange transition-colors text-sm">Request Demo</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h3 className="font-medium text-gray-900 mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/support" className="text-gray-600 hover:text-brand-orange transition-colors text-sm">Support</Link></li>
              <li><Link to="/documentation" className="text-gray-600 hover:text-brand-orange transition-colors text-sm">Documentation</Link></li>
              <li><Link to="/blog" className="text-gray-600 hover:text-brand-orange transition-colors text-sm">Blog</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h3 className="font-medium text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-600 hover:text-brand-orange transition-colors text-sm">About Us</Link></li>
              <li><Link to="/careers" className="text-gray-600 hover:text-brand-orange transition-colors text-sm">Careers</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-brand-orange transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">© 2025 Creatorku. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-500 hover:text-brand-orange transition-colors text-sm">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-500 hover:text-brand-orange transition-colors text-sm">Terms of Service</Link>
            <Link to="/cookies" className="text-gray-500 hover:text-brand-orange transition-colors text-sm">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
