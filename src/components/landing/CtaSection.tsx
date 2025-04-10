
import React from 'react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Link } from 'react-router-dom';

const CtaSection: React.FC = () => {
  return (
    <div className="bg-[#7573c0] py-20">
      <Container>
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Elevate Your Creator Profile?
          </h2>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Join thousands of content creators who are showcasing their value to brands and growing their business.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-[#ff912c] hover:bg-[#e8821e] text-white"
              asChild
            >
              <Link to="/register">Get Started Today</Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10"
              asChild
            >
              <Link to="/p/demo">See Sample Portfolio</Link>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default CtaSection;
