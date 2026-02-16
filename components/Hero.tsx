
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative flex flex-col items-center min-h-screen w-full font-medium overflow-hidden"
      style={{
        color: 'rgb(98, 105, 125)',
        backgroundImage: 'url("https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/68d55fd858758866e4012485_background-gradient-v8-builderai-webflow-template.png")',
        backgroundPosition: '50% 50%',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundColor: 'rgb(247, 249, 252)',
        borderRadius: '60px',
        paddingTop: '10px',
        paddingBottom: '40px'
      }}
    >
      <div className="w-full px-6 max-w-7xl mx-auto flex flex-col flex-grow items-center justify-center relative">
        {/* Video Asset Section */}
        <div className="w-full max-w-4xl flex items-center justify-center -mb-8">
          <video
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260215_113955_4b157823-cf47-42bc-8fdd-53a725002a9c.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-auto max-h-[500px] mix-blend-multiply object-contain pointer-events-none"
          />
        </div>

        {/* Text Content */}
        <div className="flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-8 duration-1000 z-10">
          <h1 
            style={{ color: 'rgb(3, 11, 29)', fontWeight: 600 }}
            className="text-4xl md:text-[72px] leading-[1.1] mb-4"
          >
            Automate repetitive.<br className="hidden md:block" /> Focus on growth.
          </h1>
          <p className="text-base md:text-lg mb-8 max-w-2xl leading-relaxed">
            The next-generation AI agent platform that handles lead generation, customer support, and data entry while you build.
          </p>
          
          <div className="flex items-center flex-wrap justify-center">
            <a 
              href="https://builderflowtemplate.webflow.io/company-pages/pricing" 
              className="group relative inline-flex items-center justify-center bg-[#030303] text-white px-8 py-4 rounded-[12px] border-2 border-[#030303] font-semibold transition-all hover:bg-transparent hover:text-[#030b1d] overflow-hidden"
            >
              <div className="relative z-10 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                <span>Get Started</span>
              </div>
              <div className="absolute inset-0 z-[1] bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2">
                 <span className="material-symbols-outlined text-[#030b1d] text-[20px]">arrow_forward</span>
                 <span className="text-[#030b1d]">Get Started</span>
              </div>
            </a>
          </div>
        </div>

        {/* Scroll Indicator Icon Under Hero Section */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <span className="material-symbols-outlined text-4xl">keyboard_arrow_down</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;