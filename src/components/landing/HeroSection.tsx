
import React from 'react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import Link from 'next/link';
import Image from 'next/image';

const HeroSection: React.FC = () => {
  return (
    <div className="relative bg-white overflow-hidden">
      <Container className="py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              <span className="block text-gray-900">Elevate Your</span>
              <span className="block text-[#ff912c]">Creator Profile</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-xl">
              Showcase your social media analytics and create professional portfolios to impress brands and grow your creator business.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-[#ff912c] hover:bg-[#e8821e] text-white"
                asChild
              >
                <Link href="/register">Get Started Free</Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-[#7573c0] text-[#7573c0] hover:bg-[#7573c0] hover:text-white"
                asChild
              >
                <Link href="/login">Sign In</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-[400px] md:h-[500px]">
            <Image 
              src="/placeholder.svg" 
              alt="Creatorku Dashboard Preview" 
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default HeroSection;
