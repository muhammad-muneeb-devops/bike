"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import logo from '@/assets/fav-icon.png';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  // If we are on the homepage, the top starts transparent. Otherwise, always start solid to fix light background issues.
  const isHome = pathname === '/';
  const isSolid = !isHome || isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const bgColorClass = isSolid ? 'bg-white shadow-md' : 'bg-transparent';
  const textColorClass = isSolid ? 'text-dark' : 'text-white';
  const pyClass = isSolid ? 'py-4' : 'py-6';

  return (
    <header className={`fixed left-0 w-full top-0 z-50 transition-all duration-300 px-8 ${pyClass} ${bgColorClass}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex-shrink-0">
          <Link href="/" className="inline-block">
            <Image
              src={logo}
              alt="Bike Tour Pro"
              width={40}
              height={40}
              className="w-auto h-10 object-contain"
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className={`hidden md:flex flex-row items-center space-x-6 font-bold text-sm tracking-widest ${textColorClass}`}>
          <Link href="/" className="hover:text-primary transition-colors">HOME</Link>
          <Link href="/#about" className="hover:text-primary transition-colors">ABOUT</Link>
          <Link href="/features" className="hover:text-primary transition-colors">FEATURES</Link>
          <Link href="/blog" className="hover:text-primary transition-colors">BLOGS</Link>
          <Link href="/#contact" className="hover:text-primary transition-colors">CONTACT US</Link>
        </nav>

        {/* Mobile Toggle Toggle Button */}
        <button 
          className={`md:hidden flex items-center text-2xl focus:outline-none transition-colors ${textColorClass} hover:text-primary`}
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle Navigation"
        >
          {isMobileOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl flex flex-col items-center space-y-6 font-bold text-sm tracking-widest text-dark border-t border-gray-100 transition-all duration-300 overflow-hidden ${isMobileOpen ? 'max-h-[400px] py-8 opacity-100' : 'max-h-0 py-0 opacity-0'}`}
      >
        <Link href="/" className="hover:text-primary transition-colors w-full text-center py-2" onClick={() => setIsMobileOpen(false)}>HOME</Link>
        <Link href="/#about" className="hover:text-primary transition-colors w-full text-center py-2" onClick={() => setIsMobileOpen(false)}>ABOUT</Link>
        <Link href="/features" className="hover:text-primary transition-colors w-full text-center py-2" onClick={() => setIsMobileOpen(false)}>FEATURES</Link>
        <Link href="/blog" className="hover:text-primary transition-colors w-full text-center py-2" onClick={() => setIsMobileOpen(false)}>BLOGS</Link>
        <Link href="/#contact" className="hover:text-primary transition-colors w-full text-center py-2" onClick={() => setIsMobileOpen(false)}>CONTACT US</Link>
      </div>
    </header>
  );
}
