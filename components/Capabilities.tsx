
import React from 'react';

const CapabilityCard = ({ icon, title, description }: { 
  icon: string, 
  title: string, 
  description: string
}) => (
  <div className="flex flex-col items-start gap-4 p-4">
    <div style={{
      display: 'grid',
      gridTemplateColumns: '64px auto',
      alignItems: 'center',
      gap: '12px',
      borderRadius: '32px',
    }}>
      <img 
        src={icon} 
        alt={title} 
        style={{ 
          width: '64px', 
          height: '64px', 
          borderRadius: '20px', 
          objectFit: 'cover' 
        }} 
      />
      <div style={{ color: 'rgb(3, 11, 29)', fontSize: '24px', fontWeight: 600 }}>
        {title}
      </div>
    </div>
    <p style={{ color: 'rgb(98, 105, 125)', fontWeight: 500 }} className="text-[16px] leading-relaxed pl-2">
      {description}
    </p>
  </div>
);

const Capabilities: React.FC = () => {
  const capabilities = [
    {
      title: "Smart Triage",
      description: "Automatically categorize and route incoming leads or support tickets.",
      icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8bd4d30e49361f3349_vertex-marquee-item-icon-builderflow-webflow-template.png"
    },
    {
      title: "Infinite Scale",
      description: "Our agents process thousands of requests simultaneously without latency.",
      icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8b7f73942fecfa5565_novamind-marquee-item-icon-builderflow-webflow-template.png"
    },
    {
      title: "Enterprise Security",
      description: "SOC2 Type II compliant with end-to-end encryption for all sensitive data.",
      icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8a88572ba1d6301628_argo-marquee-item-icon-builderflow-webflow-template-1.png"
    },
    {
      title: "Human-in-the-loop",
      description: "Optionally require human approval for high-value actions or critical edits.",
      icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8ca27752bd3f0f05c6_eon-marquee-item-icon-builderflow-webflow-template.png"
    },
    {
      title: "Custom Integrations",
      description: "Build your own connectors using our robust GraphQL and REST APIs.",
      icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8c643943591695cec6_helix-marquee-item-icon-builderflow-webflow-template.png"
    },
    {
      title: "Deep Analytics",
      description: "Understand exactly how much time and money your agents are saving.",
      icon: "https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/6925cd8cbabf6a2f1188a766_lumina-marquee-item-icon-builderflow-webflow-template.png"
    }
  ];

  return (
    <section className="px-4 md:px-6 py-12">
      <div 
        style={{
          color: 'rgb(98, 105, 125)',
          backgroundImage: 'url("https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/68d58e649d37a0a28abf417b_background-gradient-v9-builderai-webflow-template.png")',
          backgroundPosition: '50% 50%',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          fontWeight: 500,
          paddingBottom: 'clamp(80px, 15vw, 194px)',
          paddingTop: 'clamp(80px, 15vw, 194px)',
          position: 'relative',
          borderRadius: '60px'
        }}
        className="max-w-[1440px] mx-auto overflow-hidden"
      >
        <div className="px-6 md:px-12">
          {/* Header Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
            <div className="lg:col-span-7">
              <h2 
                style={{ color: 'rgb(3, 11, 29)', fontSize: 'clamp(40px, 8vw, 60px)', fontWeight: 600 }}
                className="leading-[1.1] tracking-tight"
              >
                Capabilities beyond <br /> simple automation.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pt-8">
              <p className="text-[18px] md:text-[20px] text-[#62697d] font-medium leading-relaxed">
                While others provide static templates, NovaAI learns your business context to deliver personalized results.
              </p>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {capabilities.map((cap, index) => (
              <CapabilityCard 
                key={index}
                title={cap.title}
                description={cap.description}
                icon={cap.icon}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
