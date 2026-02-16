import React from 'react';

const IntegrationIcon = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <div className={`absolute flex items-center justify-center bg-white rounded-3xl shadow-lg shadow-black/5 p-4 w-20 h-20 md:w-24 md:h-24 transition-transform hover:scale-110 ${className}`}>
    <img src={src} alt={alt} className="w-10 h-10 md:w-12 md:h-12 object-contain" />
  </div>
);

const FeatureItem = ({ icon, text }: { icon: string; text: string }) => (
  <div className="flex items-center gap-3">
    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#Eef2f6]">
       <span className="material-symbols-outlined text-[#030b1d] text-[20px]">{icon}</span>
    </div>
    <span className="text-[#030b1d] font-semibold text-lg">{text}</span>
  </div>
);

const ConnectStack: React.FC = () => {
  return (
    <section className="px-4 md:px-6 py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* Header */}
        <div className="mb-16 md:mb-24 max-w-2xl mx-auto">
             <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white shadow-sm border border-gray-100 mb-8">
                <span className="material-symbols-outlined text-[#FF5A5F] text-[28px]">settings</span>
            </div>
          <h2 className="text-[40px] md:text-[56px] leading-[1.1] font-semibold text-[#030b1d] mb-6 tracking-tight">
            Connect your stack.
          </h2>
          <p className="text-[18px] md:text-[20px] text-[#62697d] font-medium leading-relaxed">
            NovaAI connects with over 50+ enterprise tools out of the box. No more siloed data or manual copy-pasting between browser tabs.
          </p>
        </div>

        {/* Arc Layout Container */}
        <div className="relative w-full max-w-[800px] h-[300px] md:h-[400px] mb-12">
            
             {/* Center Logo */}
             <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 z-10 flex flex-col items-center gap-2">
                <span className="text-[#030b1d] font-bold text-xl">NovaAI</span>
                 <span className="text-[#62697d] text-sm">Seamless integrations</span>
             </div>

            {/* Arc Icons - Positioned absolutely to form an arc */}
            {/* Left Most - Gmail */}
            <IntegrationIcon 
                src="https://img.icons8.com/color/96/gmail-new.png" 
                alt="Gmail" 
                className="left-0 bottom-0 md:bottom-10 -translate-x-1/2 rotate-[-40deg]"
            />
            
            {/* Left Mid - Loom (using generic spinner for now as placeholder for something proprietary) */}
             <IntegrationIcon 
                src="https://img.icons8.com/color/96/salesforce.png" 
                alt="Salesforce" 
                className="left-[20%] top-[30%] rotate-[-20deg]"
            />

            {/* Center - Google Meet */}
            <IntegrationIcon 
                src="https://img.icons8.com/color/96/google-meet.png" 
                alt="Google Meet" 
                className="left-1/2 top-0 -translate-x-1/2"
            />

            {/* Right Mid - Outlook */}
             <IntegrationIcon 
                src="https://img.icons8.com/color/96/microsoft-outlook-2019.png" 
                alt="Outlook" 
                className="right-[20%] top-[30%] rotate-[20deg]"
            />

            {/* Right Most - Teams */}
            <IntegrationIcon 
                src="https://img.icons8.com/color/96/stripe.png" 
                alt="Stripe" 
                className="right-0 bottom-0 md:bottom-10 translate-x-1/2 rotate-[40deg]"
            />
        </div>

        {/* Features List */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mb-12">
          <FeatureItem icon="sync" text="Native Salesforce sync" />
          <FeatureItem icon="payments" text="Stripe API automation" />
          <FeatureItem icon="webhook" text="Custom Webhooks" />
        </div>

        {/* CTA */}
        <a 
            href="#" 
            className="group inline-flex items-center gap-2 text-[#030b1d] font-bold text-lg hover:opacity-80 transition-opacity"
        >
            Explore all integrations
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
        </a>

      </div>
    </section>
  );
};

export default ConnectStack;
