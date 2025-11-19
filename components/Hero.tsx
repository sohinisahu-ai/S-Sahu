import React from 'react';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 pb-12 bg-paper overflow-hidden">
      {/* Animated Pastel Background - Two Color Combination (Blue & Rose) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        {/* Blob 1: Blue */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-pastel-blue/60 rounded-full filter blur-[80px] animate-blob"></div>
        {/* Blob 2: Rose */}
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-pastel-rose/60 rounded-full filter blur-[80px] animate-blob" style={{ animationDelay: '2s' }}></div>
        {/* Blob 3: Blue (Repeating for balance) */}
        <div className="absolute bottom-[-20%] left-[20%] w-[50vw] h-[50vw] bg-pastel-blue/60 rounded-full filter blur-[80px] animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" 
           style={{ 
             backgroundImage: `radial-gradient(#1A1A1A 1px, transparent 1px)`, 
             backgroundSize: '32px 32px' 
           }}>
      </div>
      
      <div className="max-w-4xl mx-auto text-center z-10 space-y-8 relative">
        <div className="inline-block border-b border-accent pb-1 mb-4">
          <span className="text-xs uppercase tracking-[0.3em] text-gray-500">Life Advisory</span>
        </div>
        
        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl leading-[0.9] text-ink">
          The <span className="italic text-gray-700">Generalists</span> <br/> 
          <span className="text-4xl md:text-6xl lg:text-7xl align-top font-light">&</span> <br/>
          Conversationalists
        </h1>
        
        <p className="max-w-lg mx-auto text-lg md:text-xl font-light text-gray-600 leading-relaxed mt-8">
          We bridge the gaps between your life's compartments. We curate meaning across relationships, career, finance, home essentials, and philosophy.
        </p>

        <div className="pt-12">
          <a href="#dialogue" className="group inline-flex items-center gap-3 px-8 py-4 bg-ink text-white text-sm uppercase tracking-widest hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl">
            Start the conversation
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-0 right-0 flex justify-center animate-bounce duration-[3000ms] z-10">
        <span className="text-xs text-gray-400 uppercase tracking-widest">Scroll</span>
      </div>
    </section>
  );
};