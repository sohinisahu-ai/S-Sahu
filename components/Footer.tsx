import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-paper pt-24 pb-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="font-serif text-5xl mb-6 text-ink">Let's Talk.</h2>
            <p className="text-gray-600 font-light max-w-md mb-8">
              Whether you have a specific project or just a vague sense that something is missing, the first step is a conversation.
            </p>
            <a href="mailto:hello@generalists.com" className="text-xl border-b border-ink pb-1 hover:text-accent hover:border-accent transition-colors">
              hello@generalists.com
            </a>
          </div>
          
          <div className="flex flex-col justify-end md:items-end">
             <ul className="space-y-2 text-right">
               <li><a href="#" className="text-sm text-gray-500 hover:text-ink">LinkedIn</a></li>
               <li><a href="#" className="text-sm text-gray-500 hover:text-ink">Twitter</a></li>
               <li><a href="#" className="text-sm text-gray-500 hover:text-ink">Substack</a></li>
             </ul>
          </div>
        </div>
        
        <div className="flex justify-between items-center pt-8 border-t border-gray-100 text-xs text-gray-400 uppercase tracking-wider">
          <span>© {new Date().getFullYear()} The Generalists & Conversationalists</span>
          <span>Designed by Gemini</span>
        </div>
      </div>
    </footer>
  );
};