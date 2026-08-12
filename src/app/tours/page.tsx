import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ToursPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow flex flex-col pt-32 pb-24 bg-light">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center text-dark">
            Our <span className="text-primary">Tours</span>
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Tour Cards will be fetched from Strapi and mapped here */}
            
            {/* Mock Tour Card */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 bg-gray-300"></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">Example Tour</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  This is a placeholder for the tour description that will be loaded from Strapi.
                </p>
                <div className="flex justify-between items-center text-sm font-bold text-gray-500 mb-4">
                  <span>Duration: 7 Days</span>
                  <span className="text-primary text-xl">$1,200</span>
                </div>
                <a href="#" className="block w-full text-center border-2 border-primary text-primary py-2 uppercase tracking-widest text-xs font-bold hover:bg-primary hover:text-white transition-colors">
                  View Details
                </a>
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
