import React from 'react';

export const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-32 px-6 bg-ink text-paper relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <span className="block text-accent text-xs uppercase tracking-[0.2em] mb-8">The Manifesto</span>
        
        <h2 className="font-serif text-4xl md:text-6xl leading-tight mb-12">
          "Specialization is for insects." <br/>
          <span className="text-gray-500 italic text-2xl md:text-4xl block mt-4">— Robert A. Heinlein</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 text-gray-300 font-light leading-relaxed">
          <p>
            The modern individual is expected to be an expert parent, a savvy investor, a discerning consumer of technology and appliances, and a philosopher all at once. Yet, we often treat these as separate lives.
          </p>
          <p>
            We are proud Generalists. We help you connect the dots between your bank account and your values, the tools you buy for your home and your peace of mind. We believe clarity comes from the nuanced exchange of ideas—whether about marriage or washing machines.
          </p>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute -right-20 top-20 w-96 h-96 bg-pastel-blue rounded-full mix-blend-overlay filter blur-[100px] opacity-10 animate-pulse"></div>
      <div className="absolute -left-20 bottom-20 w-72 h-72 bg-pastel-rose rounded-full mix-blend-overlay filter blur-[80px] opacity-10"></div>
    </section>
  );
};