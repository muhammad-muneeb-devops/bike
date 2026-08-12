import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Features | Bike Tour Pro',
  description: 'Bicycle Touring Features. Discover the revolutionary bike tour booking software built for easy tour management.',
};

export default function FeaturesPage() {
  const mobileFeatures = [
    {
      title: "Explore Tours",
      description: "Using the Bike Tour Pro Application, tourists have the opportunity to find Bike Tours that suit their tastes. They can also narrow down their search for tours by region, length of the tour and so on.",
      image: "https://biketourpro.com/wp-content/uploads/2023/07/Explore-Tour.webp"
    },
    {
      title: "Tourist Interaction",
      description: "Connect and Share: Create Lasting Memories with Your Bicycle Tours Fellow Travelers. More Than Just a Tour: Interact, Bond, and Create Lifelong Friendships.",
      image: "https://biketourpro.com/wp-content/uploads/2023/07/Tourist-Interaction-943x1024.webp"
    },
    {
      title: "Notification from Admin About Tour and guide",
      description: "Stay Informed and Inspired: Get Updates Straight from the Tour Guide Experts. Your Tour Connection: Stay Connected with Important Announcements.",
      image: "https://biketourpro.com/wp-content/uploads/2023/07/Receive-Notification-1024x1024.webp"
    },
    {
      title: "Secure Tour payment through App",
      description: "Peace of Mind, Hassle-Free Payments: Experience Secure Transactions. Seamless and Secure: Pay for Your Bicycle Tours with Confidence.",
      image: "https://biketourpro.com/wp-content/uploads/2023/07/Secure-Payment-1.webp"
    },
    {
      title: "Tip your Bike Tour Guide",
      description: "Let Us Make Life Easy: Thank Those Fantastic Tour Guides. Appreciate Excellent Service: Give a Great Tip to Your Remarkable Bike Tour Guide.",
      image: "https://biketourpro.com/wp-content/uploads/2023/07/Tip-your-guide-1024x1024.webp"
    }
  ];

  const webFeatures = [
    {
      title: "Manage Bike Tours",
      description: "Efficiency at its Finest: Streamline and Optimize Your Bike Touring Management. Master the Art of Tour Coordination: Take Control of Every Detail.",
      image: "https://biketourpro.com/wp-content/uploads/2023/07/Manage-Tours-1.webp"
    },
    {
      title: "Easy payment management",
      description: "",
      image: "https://biketourpro.com/wp-content/uploads/2023/07/money-manage.webp"
    },
    {
      title: "Tourist Management",
      description: "Exceptional Care, Unforgettable Experiences: Elevate Your Tourist Management. Delight Your Bicycle touring Guests: Streamline and Personalize Every Interaction.",
      image: "https://biketourpro.com/wp-content/uploads/2023/07/Tourist-Management-1.webp"
    },
    {
      title: "Assign guides to bike tours",
      description: "",
      image: "https://biketourpro.com/wp-content/uploads/2023/07/Assign-Tour.webp"
    },
    {
      title: "Bike Touring Brand Awareness",
      description: "Give Journey To Brand Promotion a New Turn – Increase Exposure in the Travel Sector. From the Shadows to the Spotlight: Increase the Reach and Influence of Your Bike Tour Brand.",
      image: "https://biketourpro.com/wp-content/uploads/2023/07/Brand-awareness.webp"
    },
    {
      title: "Share tour updates with tourists",
      description: "Stay in the Loop: Keep Your Tourists Engaged with Timely Updates. Real-Time Adventure: Share Exciting Tour Updates Directly with Your bike trip Guests.",
      image: "https://biketourpro.com/wp-content/uploads/2023/07/Share-tour-updates-with-tourists.webp"
    }
  ];

  return (
    <>
      <Navbar />
      <main className="flex-grow flex flex-col pt-32 pb-24 bg-light overflow-hidden">
        
        {/* Main Header */}
        <div className="container mx-auto px-4 mb-20">
          <div className="text-center animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-dark leading-tight">
              Bicycle Touring <span className="text-primary">Features</span>
            </h1>
            <h3 className="text-xl md:text-2xl font-bold bg-darker text-white inline-block px-6 py-3 tracking-wide">
              (Bike Tour Pro)
            </h3>
          </div>
        </div>

        {/* Section 1: Mobile App */}
        <section className="bg-white py-20 border-t border-gray-100">
          <div className="container mx-auto px-4 text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-dark inline-block border-b-4 border-primary pb-2">
              Mobile App for Customer of Bike Touring
            </h2>
            <h6 className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto font-medium">
              This application used for booking, payments, guide & more to tourist of bike tours
            </h6>
          </div>
          
          <div className="container mx-auto px-4 max-w-6xl">
            {mobileFeatures.map((feature, idx) => {
              const isTextLeft = idx % 2 === 0;
              return (
                <div key={idx} className={`flex flex-col md:flex-row items-center justify-between gap-12 mb-24 last:mb-0 ${isTextLeft ? '' : 'md:flex-row-reverse'}`}>
                  <div className="w-full md:w-5/12 flex justify-center">
                    <img 
                      src={feature.image} 
                      alt={feature.title} 
                      className="max-w-full h-auto max-h-[450px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 rounded-xl"
                      fetchPriority={idx === 0 ? "high" : "auto"}
                    />
                  </div>
                  <div className="w-full md:w-6/12">
                    <h3 className="text-3xl font-bold mb-6 text-dark hover:text-primary transition-colors">{feature.title}</h3>
                    {feature.description && (
                      <div className="bg-light/50 border-l-4 border-primary pl-6 py-4 shadow-sm rounded-r-lg">
                        <p className="text-lg text-gray-600 leading-relaxed font-medium">
                          {feature.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: Web App */}
        <section className="bg-light py-20 border-t border-gray-200 shadow-inner">
          <div className="container mx-auto px-4 text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-dark inline-block border-b-4 border-primary pb-2">
              Web App for Management of Bike Touring
            </h2>
            <h6 className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto font-medium">
              This Web App used for manage booking, payments, guide, CRM & more to tourist of bike tours
            </h6>
          </div>
          
          <div className="container mx-auto px-4 max-w-6xl">
            {webFeatures.map((feature, idx) => {
              const isTextLeft = idx % 2 === 0;
              return (
                <div key={idx} className={`flex flex-col md:flex-row items-center justify-between gap-12 mb-24 last:mb-0 ${isTextLeft ? '' : 'md:flex-row-reverse'}`}>
                  <div className="w-full md:w-5/12 flex justify-center">
                    <img 
                      src={feature.image} 
                      alt={feature.title} 
                      className="max-w-full h-auto max-h-[450px] object-contain drop-shadow-md hover:drop-shadow-2xl hover:scale-105 transition-all duration-500 rounded-xl bg-white p-4" 
                    />
                  </div>
                  <div className="w-full md:w-6/12">
                    <h3 className="text-3xl font-bold mb-6 text-dark hover:text-primary transition-colors">{feature.title}</h3>
                    {feature.description && (
                      <div className="bg-white border-l-4 border-primary pl-6 py-4 shadow-sm rounded-r-lg">
                        <p className="text-lg text-gray-600 leading-relaxed font-medium">
                          {feature.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
