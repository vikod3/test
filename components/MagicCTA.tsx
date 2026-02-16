
import React from 'react';

const MagicCTA: React.FC = () => {
  return (
    <section className="px-4 md:px-10 py-12 md:py-24">
      <div 
        className="relative overflow-hidden w-full max-w-7xl mx-auto flex flex-col items-center text-center"
        style={{
          color: 'rgb(98, 105, 125)',
          backgroundImage: 'url("https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/68d55fd858758866e4012485_background-gradient-v8-builderai-webflow-template.png")',
          backgroundPosition: '50% 50%',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          fontWeight: 500,
          paddingBottom: '60px',
          paddingTop: '80px',
          borderRadius: '40px',
          backgroundColor: 'rgb(247, 249, 252)'
        }}
      >
        <div className="px-6 w-full">
          {/* Floating Objects Grid */}
          <div className="grid grid-cols-2 md:flex md:flex-row items-center justify-center gap-4 md:gap-0 mb-8 overflow-hidden pointer-events-none">
            <img 
              src="https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/68d55fc414f45ba040bb854d_energy-node-home-builderai-webflow-template.png" 
              className="w-24 h-24 md:w-[323px] md:h-[333px] animate-float transition-transform hover:scale-110"
              style={{ animationDelay: '0s' }}
              alt="energy node"
            />
            <img 
              src="https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/68d55fc4ea9d05fbb7b63cda_cilinder-home-builderai-webflow-template.png" 
              className="w-24 h-24 md:w-[300px] md:h-[296px] animate-float"
              style={{ animationDelay: '0.5s' }}
              alt="cylinder"
            />
            <img 
              src="https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/68d55fc423445907356e67e1_cube-home-builderai-webflow-template.png" 
              className="w-24 h-24 md:w-[323px] md:h-[325px] animate-float"
              style={{ animationDelay: '1s' }}
              alt="cube"
            />
            <img 
              src="https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/68d55fc402b9fc1a9a52c98e_ring-home-builderai-webflow-template.png" 
              className="w-24 h-24 md:w-[323px] md:h-[311px] animate-float"
              style={{ animationDelay: '1.5s' }}
              alt="ring"
            />
          </div>

          {/* Text Content */}
          <div className="flex flex-col items-center justify-center gap-6 max-w-3xl mx-auto">
            <h2 
              style={{ color: 'rgb(3, 11, 29)', fontWeight: 600 }}
              className="text-4xl md:text-[72px] leading-[1.1] tracking-tight"
            >
              Build AI that feels like magic
            </h2>
            <p className="text-base md:text-[18px] max-w-xl">
              Lorem ipsum dolor sit amet consectetur blandit massa aenean arcu purus blandit tempor maecenas nibh leo.
            </p>
            
            {/* Double Layer Button Style from snippet */}
            <div className="mt-4 flex justify-center">
              <a 
                href="https://builderflowtemplate.webflow.io/company-pages/pricing" 
                className="group relative inline-flex items-center justify-center px-10 py-5 bg-[#030303] text-white border-2 border-[#030303] rounded-[16px] font-bold overflow-hidden transition-all hover:bg-transparent hover:text-[#030303]"
              >
                <div className="relative z-10 flex items-center gap-3">
                   <span className="material-symbols-outlined text-[20px]">magic_button</span>
                   <span>Start creating</span>
                </div>
                {/* Overlay effect to match snippet's layered divs if needed, but Tailwind group-hover is cleaner */}
                <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center">
                   <div className="flex items-center gap-3 text-[#030303]">
                      <span className="material-symbols-outlined text-[20px]">magic_button</span>
                      <span>Start creating</span>
                   </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default MagicCTA;
