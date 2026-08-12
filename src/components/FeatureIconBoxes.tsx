import { FaUsers, FaCreditCard, FaBiking, FaBell, FaWeixin, FaComments, FaMapMarkerAlt, FaUserShield, FaChartBar } from 'react-icons/fa';
import Link from 'next/link';

export default function FeatureIconBoxes() {
  const features = [
    { icon: FaUsers, title: "Tour Management", description: "Manage your bike tours, add more tours easily from the portal." },
    { icon: FaCreditCard, title: "Receive and Track payment", description: "No hassle of managing payments manually, tourists can pay for the bike tour when booking." },
    { icon: FaBiking, title: "Collect Tourist Information", description: "No need to ask every tourist to fill up forms." },
    { icon: FaBell, title: "Send Tour Updates", description: "Quickly send update to the group of tourist for any bike touring." },
    { icon: FaWeixin, title: "Tour Guide Interaction", description: "Onboard tour guide before the cycle tour starts, tour guide can message tour group members." },
    { icon: FaComments, title: "Tourist Chat & Fun", description: "Tourists can start talking to each before and during the tour and road trip. They can even send pictures." },
    { icon: FaMapMarkerAlt, title: "Navigation & GPS", description: "App also enables user to use third party navigation apps like 'Ride with GPS'." },
    { icon: FaUserShield, title: "CRM", description: "Manage everything and maintain customers' data." },
    { icon: FaChartBar, title: "Dashboard & Reporting", description: "Use your customers data improve your bike tours business, financials and even for marketing." },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold mb-4">Top Features of <span className="text-primary">Bike Touring Software</span></h3>
          <h3 className="text-2xl font-bold bg-darker text-white inline-block px-4 py-2 mt-2">
            Our Software Designed with These:
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-6xl mx-auto">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center p-6 transition-transform hover:-translate-y-2 duration-300">
              <div className="text-5xl text-dark hover:text-primary transition-colors mb-6">
                <feature.icon />
              </div>
              <h5 className="text-xl font-bold mb-3">{feature.title}</h5>
              <p className="text-gray-600 text-base">{feature.description}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/features" className="inline-block border-2 border-primary text-primary px-8 py-4 text-xs font-bold tracking-[4px] uppercase hover:bg-primary hover:text-white transition-colors">
            VIEW ALL
          </Link>
        </div>
      </div>
    </section>
  );
}
