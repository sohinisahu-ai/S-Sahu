import React from 'react';
import { Heart, Briefcase, Wallet, BookOpen, Refrigerator } from 'lucide-react';

const ServiceCard: React.FC<{ title: string; description: string; icon: React.ReactNode; index: number }> = ({ title, description, icon, index }) => (
  <div className="group p-8 border border-gray-100 hover:border-gray-300 transition-colors duration-500 bg-white/60 backdrop-blur-sm hover:bg-white relative overflow-hidden shadow-sm hover:shadow-md">
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
      <span className="font-serif text-6xl text-gray-300 italic">{index + 1}</span>
    </div>
    <div className="mb-6 text-gray-400 group-hover:text-accent transition-colors">
      {icon}
    </div>
    <h3 className="font-serif text-2xl mb-4 text-ink">{title}</h3>
    <p className="text-gray-600 font-light leading-relaxed text-sm">{description}</p>
  </div>
);

export const Services: React.FC = () => {
  const services = [
    {
      title: "Relational Dynamics",
      description: "Navigating the complexities of partnership, dating, and family. We provide the objective perspective needed to build healthy, sustainable connections and resolve conflict.",
      icon: <Heart size={32} />
    },
    {
      title: "The Working Parent",
      description: "Specializing in the unique tension between professional ambition and maternal/paternal responsibility. We help design systems to thrive in both boardrooms and playrooms.",
      icon: <Briefcase size={32} />
    },
    {
      title: "Financial Psychology",
      description: "Money is rarely just about math; it’s about safety, status, and values. We help you understand your relationship with wealth and align your finances with your life philosophy.",
      icon: <Wallet size={32} />
    },
    {
      title: "Domestic Infrastructure",
      description: "Strategic advice on white goods and home essentials. We tell you what to buy and why (or why not), derived from professional engineering expertise and decades of practical life experience.",
      icon: <Refrigerator size={32} />
    },
    {
      title: "Pedagogy & Life Philosophy",
      description: "From educational choices for your children to defining your own operating system for life. We help you articulate *how* and *why* you live, learn, and teach.",
      icon: <BookOpen size={32} />
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-gradient-to-b from-paper via-pastel-blue/20 to-pastel-rose/10 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-200 pb-8">
          <div className="max-w-xl">
             <h2 className="font-serif text-5xl md:text-6xl text-ink mb-6">Life, Synthesized</h2>
             <p className="text-gray-500 font-light">
               Holistic guidance for the complex intersections of modern life.
             </p>
          </div>
          <div className="hidden md:block pb-2">
            <span className="text-xs uppercase tracking-widest text-gray-400">Offerings</span>
          </div>
        </div>
        
        {/* Grid adjusted to 3 columns on large screens to accommodate 5 items nicely (3 top, 2 bottom) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <ServiceCard key={i} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};