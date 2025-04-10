
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const CtaSection: React.FC = () => {
  return (
    <section className="py-20 px-4 md:px-8 bg-brand-purple text-white">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to showcase your content creator journey?
        </h2>
        <p className="text-xl opacity-90 max-w-2xl mx-auto mb-10">
          Join thousands of content creators who are leveraging Creatorku to analyze their performance and impress potential partners.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/register">
            <Button className="w-full sm:w-auto px-8 py-6 text-lg bg-brand-orange hover:bg-brand-orange/90">
              Get started for free
            </Button>
          </Link>
          <Link to="/features">
            <Button variant="outline" className="w-full sm:w-auto px-8 py-6 text-lg border-white text-white hover:bg-white/10">
              Learn more about features
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
