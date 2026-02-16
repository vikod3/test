
import React from 'react';

const News: React.FC = () => {
  return (
    <section className="py-24 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <h2 className="text-[40px] md:text-[60px] font-semibold text-[#030b1d] tracking-tight">
            Our latest news
          </h2>
          <div className="flex">
            <a 
              href="#" 
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-[#030b1d] text-[#030b1d] rounded-[12px] font-bold transition-all hover:bg-[#030b1d] hover:text-white"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">explore</span>
                <span>Browse all articles</span>
              </div>
            </a>
          </div>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Featured Post */}
          <div className="lg:col-span-5">
            <a href="#" className="group block h-full">
              <div className="bg-white border-2 border-[#f7f9fc] rounded-[32px] overflow-hidden transition-all group-hover:shadow-xl group-hover:-translate-y-1">
                <img 
                  src="https://cdn.prod.website-files.com/68cc21ec139e2486889bb988/68d5c1d6b91014b6ef1bc3a3_turn-idea-into-functional-app-weekend-builderai-webflow-template.png" 
                  className="w-full aspect-[4/3] object-cover" 
                  alt="Featured Post"
                />
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-[#f4f7ff] text-[#476aff] px-3 py-1.5 rounded-[12px] text-[14px] font-bold">Build</span>
                    <span className="text-[#62697d] text-[14px] font-semibold">Sep 25, 2025</span>
                  </div>
                  <h3 className="text-[24px] md:text-[28px] font-semibold text-[#030b1d] leading-tight tracking-tight group-hover:text-[#476aff] transition-colors">
                    Turn your idea into a real, functional app this weekend
                  </h3>
                </div>
              </div>
            </a>
          </div>

          {/* List of Small Posts */}
          <div className="lg:col-span-4 flex flex-col gap-10 py-4">
            {/* Post 1 */}
            <div className="border-b-2 border-[#d3d8e9] pb-8">
              <a href="#" className="group">
                <h3 className="text-[20px] font-semibold text-[#030b1d] mb-4 leading-snug group-hover:text-[#476aff] transition-colors">
                  5 practical ways to make your AI tools work even harder for you
                </h3>
                <div className="flex items-center gap-3">
                  <span className="bg-[#f4f7ff] text-[#476aff] px-3 py-1.5 rounded-[12px] text-[14px] font-bold">Growth</span>
                  <span className="text-[#62697d] text-[14px] font-semibold">Sep 25, 2025</span>
                </div>
              </a>
            </div>

            {/* Post 2 */}
            <div className="border-b-2 border-[#d3d8e9] pb-8">
              <a href="#" className="group">
                <h3 className="text-[20px] font-semibold text-[#030b1d] mb-4 leading-snug group-hover:text-[#476aff] transition-colors">
                  How Dev Mode unlocks advanced customization for builders
                </h3>
                <div className="flex items-center gap-3">
                  <span className="bg-[#f4f7ff] text-[#476aff] px-3 py-1.5 rounded-[12px] text-[14px] font-bold">Inspire</span>
                  <span className="text-[#62697d] text-[14px] font-semibold">Sep 25, 2025</span>
                </div>
              </a>
            </div>

            {/* Post 3 */}
            <div>
              <a href="#" className="group">
                <h3 className="text-[20px] font-semibold text-[#030b1d] mb-4 leading-snug group-hover:text-[#476aff] transition-colors">
                  From zero to launch without ever writing a single line of code
                </h3>
                <div className="flex items-center gap-3">
                  <span className="bg-[#f4f7ff] text-[#476aff] px-3 py-1.5 rounded-[12px] text-[14px] font-bold">Growth</span>
                  <span className="text-[#62697d] text-[14px] font-semibold">Sep 25, 2025</span>
                </div>
              </a>
            </div>
          </div>

          {/* Newsletter Card */}
          <div className="lg:col-span-3">
            <div className="h-full bg-cover bg-center rounded-[32px] p-8 md:p-10 flex flex-col justify-end gap-12 relative overflow-hidden" 
                 style={{ backgroundImage: 'url("https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/68d5c7ab59be91e23a953042_background-gradient-v12-builderai-webflow-template.png")' }}>
              <img 
                src="https://cdn.prod.website-files.com/68cc21ec139e2486889bb97d/68d5ca0dd1da327a0eadd102_paper-plane-crystal-builderai-webflow-template.png" 
                className="w-[158px] h-auto object-contain" 
                alt="Paper plane icon" 
              />
              <div className="relative z-10 flex flex-col gap-6">
                <h3 className="text-[30px] font-semibold text-[#030b1d] leading-tight tracking-tight">
                  Get weekly news straight to your inbox
                </h3>
                <div className="relative group">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full h-[64px] pl-6 pr-16 bg-white border-2 border-white rounded-[16px] text-[#030b1d] placeholder:text-[#62697d] focus:outline-none focus:border-[#476aff] transition-all"
                  />
                  <button className="absolute right-[8px] top-1/2 -translate-y-1/2 w-[48px] h-[48px] bg-[#030303] text-white rounded-[12px] flex items-center justify-center hover:bg-black transition-colors">
                    <span className="material-symbols-outlined">send</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
