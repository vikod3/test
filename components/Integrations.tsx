
import React from 'react';

const ModelItem = ({ icon, name }: { icon: string; name: string }) => (
  <div className="rounded-[32px] p-3 transition-all duration-300">
    <div className="flex items-center gap-3 bg-white/40 backdrop-blur-sm md:bg-transparent p-2 rounded-2xl">
      <img 
        src={icon} 
        style={{ width: '64px', height: '64px', borderRadius: '20px', objectFit: 'cover' }} 
        alt={name} 
      />
      <div className="text-[#030b1d] text-[24px] font-semibold whitespace-nowrap">{name}</div>
    </div>
  </div>
);

const Integrations: React.FC = () => {
  const column1 = [
    { name: "Vertex-L", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8bd4d30e49361f3349_vertex-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "NovaMind-2", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8b7f73942fecfa5565_novamind-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "Argo-XL", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8a88572ba1d6301628_argo-marquee-item-icon-builderflow-webflow-template-1.png" },
    { name: "Eon-1", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8ca27752bd3f0f05c6_eon-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "Helix-3B", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8c643943591695cec6_helix-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "Lumina-7", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8cbabf6a2f1188a766_lumina-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "Cortexa-4T", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8c38568cb78db2c794_cortexa-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "Argo-M", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8a88572ba1d6301628_argo-marquee-item-icon-builderflow-webflow-template-1.png" },
  ];

  const column2 = [
    { name: "Nimbus-3", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925ceef7877cf4067bc54f4_nimbus-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "Cognia-V2", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8c8ff7117d30e6ed0f_cognia-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "Omnia-3T", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8c8ed61403d79ec06e_omnia-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "Syntra-8B-1A", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8a1c8fbfbaaf2f37dd_syntra-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "Parallax-V2", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8a7465d84e503ef8a6_parallax-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "Vortex-M", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8a84d68f1fbd51ab04_vortex-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "Lumina-7-Coder", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8cbabf6a2f1188a766_lumina-marquee-item-icon-builderflow-webflow-template.png" },
    { name: "Argo-lite", icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8a88572ba1d6301628_argo-marquee-item-icon-builderflow-webflow-template-1.png" },
  ];

  return (
    <section className="px-4 md:px-6 py-12 md:py-24">
      <div 
        className="relative max-w-7xl mx-auto overflow-hidden min-h-[600px] md:min-h-[800px] flex items-center"
        style={{
          borderRadius: '60px',
          backgroundImage: 'url("https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/68d58e649d37a0a28abf417b_background-gradient-v9-builderai-webflow-template.png")',
          backgroundPosition: '50% 50%',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundColor: 'rgb(247, 249, 252)',
          paddingTop: '100px',
          paddingBottom: '100px'
        }}
      >
        <div className="container mx-auto px-8 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Marquee Side */}
            <div className="hidden lg:block lg:col-span-7 h-[600px] relative overflow-hidden mask-fade-vertical">
              <div className="grid grid-cols-2 gap-8 absolute inset-0">
                {/* Column 1 - Scrolling Up */}
                <div className="flex flex-col gap-4 animate-scroll-up">
                  {[...column1, ...column1].map((item, i) => (
                    <ModelItem key={`c1-${i}`} icon={item.icon} name={item.name} />
                  ))}
                </div>
                {/* Column 2 - Scrolling Down */}
                <div className="flex flex-col gap-4 animate-scroll-down">
                  {[...column2, ...column2].map((item, i) => (
                    <ModelItem key={`c2-${i}`} icon={item.icon} name={item.name} />
                  ))}
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-5 flex flex-col items-start gap-8">
              <h2 
                style={{ color: 'rgb(3, 11, 29)', fontWeight: 600 }}
                className="text-[48px] md:text-[60px] leading-[1.1] tracking-tight"
              >
                Bring your AI models together
              </h2>
              <p className="text-[18px] text-[#62697d] font-medium leading-relaxed max-w-md">
                NovaAI integrates seamlessly with the industry's most advanced models, giving you the flexibility to build custom agents for any specific use case.
              </p>
              
              <div className="mt-4">
                <a 
                  href="https://builderflowtemplate.webflow.io/company-pages/pricing" 
                  className="group relative inline-flex items-center justify-center px-10 py-5 bg-[#030303] text-white border-2 border-[#030303] rounded-[12px] font-bold overflow-hidden transition-all hover:bg-transparent hover:text-[#030b1d]"
                >
                  <div className="relative z-10 flex items-center gap-3">
                    <span className="material-symbols-outlined text-[20px]">magic_button</span>
                    <span>Start creating</span>
                  </div>
                  <div className="absolute inset-0 z-[1] bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[#030b1d] text-[20px]">magic_button</span>
                    <span className="text-[#030b1d]">Start creating</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll-up {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes scroll-down {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
        .animate-scroll-up {
          animation: scroll-up 40s linear infinite;
        }
        .animate-scroll-down {
          animation: scroll-down 45s linear infinite;
        }
        .mask-fade-vertical {
          mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
    </section>
  );
};

export default Integrations;
