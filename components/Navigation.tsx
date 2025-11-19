import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Services', href: '#services' },
    { name: 'Dialogue', href: '#dialogue' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-paper/90 backdrop-blur-md py-4 border-b border-gray-100' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Unique Logo: Shape Shifter (Square to Circle) */}
        <div className="z-50 relative">
          <a href="#" className="group block">
            <div className="relative w-14 h-14 flex items-center justify-center bg-ink text-paper shadow-lg transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rounded-full group-hover:bg-accent group-hover:rotate-180">
              <span className="font-serif italic text-xl font-bold tracking-widest transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:text-ink group-hover:-rotate-180">
                TGC
              </span>
            </div>
          </a>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm uppercase tracking-widest hover:text-accent transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden z-50 relative">
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-ink hover:text-accent transition-colors">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <div className={`fixed inset-0 bg-paper flex flex-col items-center justify-center space-y-8 transition-transform duration-500 ease-in-out transform ${isOpen ? 'translate-y-0' : '-translate-y-full'} md:hidden`}>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="font-serif text-4xl italic hover:text-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};