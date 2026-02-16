import React from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import Capabilities from './components/Capabilities';
import ConnectStack from './components/ConnectStack';
import FAQ from './components/FAQ';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-medium text-[#62697d]">
      {/* Island Style Navbar */}
      <div className="fixed top-6 left-0 right-0 z-50 px-6">
        <div className="max-w-7xl mx-auto bg-white/90 backdrop-blur-md border border-gray-100 shadow-sm rounded-[24px] py-4 px-6">
          <div className="flex items-center justify-between gap-4">
            <a href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="flex items-center gap-2">
                <img
                  src="https://img.icons8.com/3d-fluency/94/rocket.png"
                  alt="Design Rocket"
                  className="h-8 md:h-10 w-auto object-contain"
                />
                <span className="text-[#030b1d] font-bold text-xl md:text-2xl tracking-tight">
                  Design Rocket
                </span>
              </div>
            </a>

            <div className="hidden lg:flex items-center justify-center gap-8 text-[#030b1d]">
              <ul className="flex items-center gap-8 list-none p-0 m-0 font-semibold">
                <li>
                  <a href="#" className="hover:text-[#476aff] transition-colors">Home</a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#476aff] transition-colors">About</a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#476aff] transition-colors">Contact</a>
                </li>
              </ul>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="#"
                className="group relative inline-flex items-center justify-center bg-[#030303] text-white px-6 md:px-8 py-3 md:py-4 rounded-[12px] border-2 border-[#030303] text-xs md:text-sm font-bold transition-all hover:bg-white hover:text-black overflow-hidden shadow-lg shadow-black/5"
              >
                <div className="relative z-10 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                  <span>Get Started</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      <main>
        <Hero />
        <Features />
        <Capabilities />
        <ConnectStack />
        <FAQ />
      </main>

      <footer className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-8">
          <div className="flex items-center gap-2 grayscale opacity-40">
            <img
              src="https://img.icons8.com/3d-fluency/94/rocket.png"
              alt="Design Rocket"
              className="h-6 w-auto"
            />
            <span className="font-bold text-lg text-[#030b1d]">Design Rocket</span>
          </div>
          <div className="flex gap-8 text-sm font-semibold text-[#62697d]">
            <a href="#" className="hover:text-[#476aff] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#476aff] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#476aff] transition-colors">Cookies</a>
          </div>
          <p className="text-sm text-[#62697d]/60">© 2025 Design Rocket. Empowering creators with AI magic.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
