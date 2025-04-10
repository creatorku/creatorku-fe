
import React from 'react';
import { Container } from '@/components/ui/container';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    content: "Creatorku has been a game-changer for my influencer career. I've landed three brand deals after sharing my portfolio!",
    author: "Alex Johnson",
    title: "Lifestyle Creator",
    avatar: "/placeholder.svg"
  },
  {
    content: "Having all my analytics in one place makes it so much easier to track my growth and show my value to potential sponsors.",
    author: "Maria Garcia",
    title: "Beauty YouTuber",
    avatar: "/placeholder.svg"
  },
  {
    content: "The professional portfolio feature helped me stand out from other creators when pitching to my dream brand collaboration.",
    author: "Jamal Wilson",
    title: "Fitness Influencer",
    avatar: "/placeholder.svg"
  }
];

const TestimonialsSection: React.FC = () => {
  return (
    <div className="bg-white py-24">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by <span className="text-[#ff912c]">Creators</span> Everywhere
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See how Creatorku is helping content creators grow their business and impress brands.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gray-50 p-8 rounded-xl relative"
            >
              <div className="mb-6">
                <svg className="h-12 w-12 text-[#7573c0]/20" fill="currentColor" viewBox="0 0 32 32">
                  <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                </svg>
              </div>
              <p className="text-gray-700 mb-6">{testimonial.content}</p>
              <div className="flex items-center">
                <Avatar className="h-10 w-10 mr-4">
                  <AvatarImage src={testimonial.avatar} />
                  <AvatarFallback>{testimonial.author[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium text-gray-900">{testimonial.author}</div>
                  <div className="text-sm text-gray-500">{testimonial.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default TestimonialsSection;
