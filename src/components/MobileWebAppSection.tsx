import { FaCheck } from 'react-icons/fa';

export default function MobileWebAppSection() {
  const customerFeatures = [
    "Seamless tour booking",
    "Personalized profiles & tour recommendations",
    "Book the tour quick and easy",
    "Receive updates for the tour you booked",
    "Get in touch with Tour Guide",
    "Chat with other tourists in group, share pics of tours"
  ];

  const adminFeatures = [
    "Easy Tour Management",
    "Streamlined booking & payment tracking",
    "Collect tourist information/preferences for tour",
    "Send tour updates to relevant tourists",
    "Powerful analytics & Reporting",
    "CRM to Manage Everything"
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-light to-white">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-[3rem] font-bold mb-2">Mobile & Web app for <span className="text-primary">Tour and Guide</span></h2>
          <h6 className="text-base font-bold text-gray-500 uppercase tracking-widest">What Our App & Web App Do?</h6>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-7xl mx-auto">
          
          <div className="w-full lg:w-1/3">
            <h3 className="text-2xl font-bold mb-6 text-darker">Customer Mobile App</h3>
            <ul className="space-y-4">
              {customerFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <FaCheck className="text-primary mt-1 flex-shrink-0" />
                  <span className="text-gray-700 text-lg">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full lg:w-1/3 flex flex-col items-center">
            <img 
              src="https://biketourpro.com/wp-content/uploads/2023/07/mid-section-img-1024x903.png" 
              alt="Mobile App" 
              className="max-w-full h-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500"
            />
            <div className="mt-8">
              <a href="/features" className="inline-block uppercase tracking-[4px] border-2 border-primary text-primary px-8 py-4 text-xs font-bold hover:bg-primary hover:text-white transition-colors">
                explore
              </a>
            </div>
          </div>

          <div className="w-full lg:w-1/3">
            <h3 className="text-2xl font-bold mb-6 text-darker">Administrator Web App</h3>
            <ul className="space-y-4">
              {adminFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <FaCheck className="text-primary mt-1 flex-shrink-0" />
                  <span className="text-gray-700 text-lg">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
