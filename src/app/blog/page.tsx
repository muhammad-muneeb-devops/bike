import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow flex flex-col pt-32 pb-24 bg-light">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center text-dark">
            Bike Tour <span className="text-primary">Blog</span>
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Blog Cards will be fetched from Strapi and mapped here */}
            
            {/* Mock Blog Card */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 bg-gray-300"></div>
              <div className="p-6">
                <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">April 10, 2026</span>
                <h3 className="text-2xl font-bold mt-2 mb-3">Example Blog Post</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  This is a placeholder for the blog snippet that will be loaded from Strapi...
                </p>
                <a href="#" className="font-bold text-primary hover:text-dark transition-colors uppercase text-sm tracking-wide">
                  Read More &rarr;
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
