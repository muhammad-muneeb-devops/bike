import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function SingleBlogPage({ params }: { params: { slug: string } }) {
  return (
    <>
      <Navbar />
      <main className="flex-grow flex flex-col pt-32 pb-24 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="mb-10 text-center">
            <span className="text-primary font-bold text-sm tracking-widest uppercase block mb-4">April 10, 2026 &bull; By Author Name</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-8 text-dark leading-tight">
              {params.slug.replace('-', ' ').toUpperCase()}
            </h1>
          </div>
          
          <div className="h-[400px] w-full bg-gray-200 rounded-lg mb-12"></div>
          
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="lead">This area will display the main blog content dynamically injected from the Strapi CMS rich text editor.</p>
            <p>From road trips to bicycle touring setups, modern tips and tricks are discussed here. Using Tailwind typography plugin or custom CSS, the spacing and styles matching the exact aesthetic of biketourpro.com will be maintained.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
