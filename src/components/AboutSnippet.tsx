export default function AboutSnippet() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          <div className="w-full md:w-1/2">
            <h2 className="text-4xl md:text-[2.5rem] font-bold mb-6">
              <span className="text-primary">About </span>Application
            </h2>
            <div className="text-gray-700 text-lg space-y-4">
              <p>
                <strong>Bike Touring</strong> Operations can be complex, time-consuming, and challenging to manage. From updating tour information, and managing payments, to understanding customer preferences, the hurdles are numerous.
              </p>
              <p>
                <strong>Bike Tour Pro</strong> is a powerful and easy-to-use tool that can help bike touring operator companies streamline their operations and improve the customer experience. The app is also <strong>white-label</strong>, so tour operator companies and travel agencies can use it as their own, with their own branding and logo.
              </p>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <img 
              src="https://biketourpro.com/wp-content/uploads/2023/07/app-hero-img-1-1024x950.png" 
              alt="How Bike Tour Booking Software Can Increase Your Sales and Operations" 
              className="max-w-full h-auto drop-shadow-xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
