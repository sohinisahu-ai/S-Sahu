import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { Services } from './components/Services';
import { ChatInterface } from './components/ChatInterface';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-paper">
      <Navigation />
      
      <main>
        <Hero />
        
        <Philosophy />
        
        <Services />
        
        <section id="dialogue" className="py-24 px-6 bg-gradient-to-br from-paper via-pastel-blue/50 to-pastel-rose/50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="font-serif text-5xl text-ink">The Digital Conversationalist</h2>
              <p className="text-gray-600 font-light leading-relaxed text-lg">
                We believe in the power of dialogue so much that we've trained a digital proxy to begin the conversation before we even meet. 
              </p>
              <p className="text-gray-600 font-light leading-relaxed">
                Ask it about our philosophy, explore a random idea, or see how we synthesize complex topics. It's a small taste of the generalist mindset.
              </p>
              
              <div className="flex gap-4 pt-4">
                <div className="px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full text-xs text-gray-500">Strategy</div>
                <div className="px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full text-xs text-gray-500">Philosophy</div>
                <div className="px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full text-xs text-gray-500">Art</div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-pastel-blue to-pastel-rose rounded-lg transform rotate-2 opacity-60 blur-xl"></div>
              <div className="relative z-10">
                <ChatInterface />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;