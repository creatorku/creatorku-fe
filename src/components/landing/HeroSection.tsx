
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const HeroSection: React.FC = () => {
  return (
    <section className="py-20 px-4 md:px-8">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          <span>SaaS for </span>
          <span className="text-brand-orange">digital resume</span>
          <span> with advanced </span>
          <span className="text-brand-orange">analytics</span>
          <span> insights for </span>
          <span className="text-brand-purple">Streamer.</span>
        </h1>
        
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ullam impedit, cupiditate dolor, libero possimus eveniet laborum voluptates laboriosam a dolore beatae hic, alias facilis rerum officia molestias expedita illo animi!
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/register">
            <Button className="w-full sm:w-auto px-8 py-6 text-lg bg-brand-purple hover:bg-brand-purple/90">
              Start for free
            </Button>
          </Link>
          <Link to="/demo">
            <Button variant="outline" className="w-full sm:w-auto px-8 py-6 text-lg border-brand-purple text-brand-purple hover:bg-brand-purple/10">
              Request a demo
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
