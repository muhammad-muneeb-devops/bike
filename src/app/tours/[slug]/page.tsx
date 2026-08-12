import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function SingleTourPage({ params }: { params: { slug: string } }) {
  return (
    <>
      <Navbar />
      <main className="flex-grow flex flex-col pt-32 pb-24 bg-light">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            <div className="h-96 bg-gray-300"></div>
            <div className="p-8 md:p-12">
              <div className="flex justify-between items-center mb-6">
                <span className="text-primary font-bold text-sm tracking-widest uppercase">7 Days</span>
                <span className="text-2xl font-bold text-dark">$1,200</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-8 text-dark">
                {params.slug.replace('-', ' ').toUpperCase()}
              </h1>
              <div className="prose max-w-none mb-12">
                <p>This is where the rich text description of the tour from Strapi will be rendered. It describes the overall experience and sets the tone for the adventure that awaits the customer.</p>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 border-b border-gray-200 pb-2">Itinerary</h3>
              <div className="prose max-w-none mb-12 text-gray-700">
                <p>Here you'll find the detailed day-by-day rich text itinerary loaded dynamically. Let the users know exactly what they will be experiencing.</p>
              </div>
              
              <div className="bg-light p-6 rounded-lg text-center border-t-4 border-primary">
                <h4 className="text-xl font-bold mb-4">Ready for the adventure?</h4>
                <a href="/#contact" className="inline-block bg-primary text-white font-bold tracking-widest uppercase px-8 py-4 text-sm hover:bg-dark transition-colors">
                  Book This Tour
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
