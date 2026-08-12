import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FeatureIconBoxes from '@/components/FeatureIconBoxes';
import MobileWebAppSection from '@/components/MobileWebAppSection';
import AboutSnippet from '@/components/AboutSnippet';
import ContactSnippet from '@/components/ContactSnippet';
import { fetchStrapi } from '@/lib/strapi';

export default async function Home() {
  const homeData = await fetchStrapi('/home-page').catch(() => null);
  const heroTitle = homeData?.HeroTitle || "Bike Touring Management Software";
  const heroSubtitle = homeData?.HeroSubtitle || "All Tour Operations Now Simplified with Bike Tour Pro";

  return (
    <>
      <Navbar />
      <main className="flex-grow flex flex-col pt-[88px]">
        {/* Hero Section with Video Background */}
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden pt-10 -mt-[88px]">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover brightness-50"
          >
            <source src="https://biketourpro.com/wp-content/uploads/2023/07/1477284_People_Sports_3840x2160.webm" type="video/webm" />
          </video>
          
          <div className="relative z-10 container text-center text-white px-4 pt-16">
            <h1 className="text-4xl sm:text-5xl md:text-[6.875rem] font-bold leading-tight mb-8 drop-shadow-lg break-words">
              {heroTitle}
            </h1>
            <p className="text-xl md:text-[1.3rem] font-normal max-w-3xl mx-auto mt-4 mb-2 drop-shadow-md">
              <strong>{heroSubtitle}</strong>
            </p>
            <p className="text-lg md:text-xl font-bold max-w-3xl mx-auto drop-shadow-md">
              Start Your Own Brand with Our White Label App and Web App
            </p>
          </div>
        </section>

        <FeatureIconBoxes />
        <MobileWebAppSection />
        
        {/* Quote Banner Section */}
        <section className="bg-dark text-white py-16 text-center">
          <div className="container flex flex-col items-center">
            <div className="text-3xl text-gray-400 mb-6 font-serif">"</div>
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Get your branded app within couple of weeks.</h3>
            <p className="text-lg text-primary font-bold">Bike Tour Pro</p>
            <div className="text-3xl text-gray-400 mt-6 font-serif">"</div>
          </div>
        </section>

        <AboutSnippet />
        <ContactSnippet />
      </main>
      <Footer />
    </>
  );
}
