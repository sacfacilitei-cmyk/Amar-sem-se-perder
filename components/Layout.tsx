
import React, { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
  onBack?: () => void;
  showBack?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, onBack, showBack }) => {
  const [logoLoaded, setLogoLoaded] = useState(true);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center py-8 px-4 sm:px-6">
      <div className="w-full max-w-2xl bg-white shadow-[0_20px_50px_rgba(30,41,59,0.1)] rounded-[3rem] overflow-hidden border border-slate-100 relative">
        
        {showBack && (
          <button 
            onClick={onBack}
            className="absolute left-6 top-8 z-20 p-2 bg-white rounded-full shadow-md border border-slate-200 text-slate-900 hover:bg-slate-50 transition-all flex items-center justify-center group"
            aria-label="Voltar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-0.5 transition-transform"><path d="m15 18-6-6 6-6"/></svg>
          </button>
        )}

        <header className="bg-white p-8 pb-4 flex flex-col items-center gap-4 relative z-10">
          <div className="relative w-full flex justify-center h-28 items-center">
            {logoLoaded ? (
              <img 
                src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/amar-sem-se-perder-logo.png" 
                alt="Amar Sem se Perder Logo" 
                className="h-full w-auto object-contain transition-opacity duration-500"
                onError={() => setLogoLoaded(false)}
              />
            ) : (
              <div className="flex flex-col items-center">
                <div className="relative group">
                  {/* Stylized Heart Logo */}
                  <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                  <svg 
                    viewBox="0 0 24 24" 
                    className="w-16 h-16 relative z-10 drop-shadow-lg"
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" 
                      className="fill-indigo-600 stroke-indigo-600"
                      strokeWidth="1.5"
                    />
                    <path 
                      d="M12 18.5l-0.85-0.78C6.15 13.12 3.5 10.42 3.5 7.5 3.5 5.25 5.25 3.5 7.5 3.5c1.26 0 2.47.59 3.26 1.52L12 6.55l1.24-1.53c.79-.93 2-1.52 3.26-1.52 2.25 0 4 1.75 4 4 0 2.92-2.65 5.62-7.65 10.22L12 18.5z" 
                      fill="url(#heartGradient)"
                    />
                    <defs>
                      <linearGradient id="heartGradient" x1="2" y1="3" x2="22" y2="21.35" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#6366f1" />
                        <stop offset="1" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div className="serif font-black text-slate-900 text-xl tracking-tighter mt-3">
                  AMAR <span className="text-indigo-600">SEM SE PERDER</span>
                </div>
              </div>
            )}
          </div>
          <div className="text-center">
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mt-1">
              Refúgio de Autoconhecimento
            </p>
          </div>
        </header>

        <main className="p-6 md:p-10 pt-4">
          {children}
        </main>

        <footer className="p-8 bg-slate-50 border-t border-slate-100">
          <p className="text-[12px] font-bold text-center text-slate-700 leading-relaxed max-w-xs mx-auto opacity-80 italic">
            "Aquele que começou a boa obra em vocês há de completá-la." – Filipenses 1:6
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
