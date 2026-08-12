export default function Footer() {
  return (
    <footer className="bg-light py-12 border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-darker text-sm text-center md:text-left gap-4">
        <div>
          <p>&copy; {new Date().getFullYear()} Bike Tour Pro. All rights reserved.</p>
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-primary">Privacy Policy</a>
          <a href="#" className="hover:text-primary">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
