
import React from 'react';

const Features: React.FC = () => {
  const cardVideo = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260216_070823_25e7aafa-6dd4-4d7c-9496-960b865cff81.mp4";

  return (
    <section className="pt-24 md:pt-[180px] pb-12 md:pb-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-24">
          <div className="lg:col-span-8">
            <div 
              style={{
                color: 'rgb(71, 106, 255)',
                backgroundColor: 'rgb(244, 247, 255)',
                borderRadius: '12px',
                borderWidth: '2px',
                borderStyle: 'solid',
                borderColor: 'rgb(244, 247, 255)',
                padding: '8px 12px',
              }}
              className="inline-flex items-center mb-6 font-semibold text-[14px] uppercase tracking-widest"
            >
              NOVA AI
            </div>
            <h2 
              style={{ 
                color: 'rgb(3, 11, 29)', 
                fontSize: 'clamp(40px, 8vw, 60px)', 
                fontWeight: 600,
                lineHeight: '1.1'
              }}
              className="tracking-tight"
            >
              Built for speed.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pt-16">
            <p 
              style={{ color: 'rgb(98, 105, 125)', fontWeight: 500 }}
              className="text-[18px] leading-relaxed"
            >
              Setting up NovaAI takes minutes, not weeks. Designed to integrate directly into your current business flow.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16 mb-24">
          {/* Card 1 */}
          <div className="flex flex-col">
            <div className="mb-0 flex justify-center md:justify-start">
              <div className="relative aspect-[1/2] w-[124px] md:w-[141px] overflow-hidden rounded-2xl bg-white">
                <video
                  src={cardVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute top-1/2 -translate-y-1/2 mix-blend-multiply pointer-events-none"
                  style={{
                    width: '300%', 
                    maxWidth: 'none',
                    height: 'auto',
                    left: '-15%',
                    transform: 'translateY(-50%) scale(1.2)',
                    transformOrigin: 'left center'
                  }}
                />
              </div>
            </div>
            <h3 
              style={{ color: 'rgb(3, 11, 29)', fontWeight: 600 }}
              className="text-[24px] mb-3 tracking-tight"
            >
              Connect Your Data
            </h3>
            <p 
              style={{ color: 'rgb(98, 105, 125)', fontWeight: 500 }}
              className="text-[16px] leading-relaxed"
            >
              Integrate with Slack, Notion, Hubspot, or your own internal database in seconds.
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col">
            <div className="mb-0 flex justify-center md:justify-start">
              <div className="relative aspect-[1/2] w-[124px] md:w-[141px] overflow-hidden rounded-2xl bg-white">
                <video
                  src={cardVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mix-blend-multiply pointer-events-none"
                  style={{
                    width: '300%',
                    maxWidth: 'none',
                    height: 'auto',
                    transform: 'translate(-50%, -50%) scale(1.2)',
                  }}
                />
              </div>
            </div>
            <h3 
              style={{ color: 'rgb(3, 11, 29)', fontWeight: 600 }}
              className="text-[24px] mb-3 tracking-tight"
            >
              Configure Your Agent
            </h3>
            <p 
              style={{ color: 'rgb(98, 105, 125)', fontWeight: 500 }}
              className="text-[16px] leading-relaxed"
            >
              Define simple rules in plain English. No coding required to build.
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col">
            <div className="mb-0 flex justify-center md:justify-start">
              <div className="relative aspect-[1/2] w-[124px] md:w-[141px] overflow-hidden rounded-2xl bg-white">
                <video
                  src={cardVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute top-1/2 -translate-y-1/2 mix-blend-multiply pointer-events-none"
                  style={{
                    width: '300%', 
                    maxWidth: 'none',
                    height: 'auto',
                    right: '-15%', 
                    transform: 'translateY(-50%) scale(1.2)',
                    transformOrigin: 'right center'
                  }}
                />
              </div>
            </div>
            <h3 
              style={{ color: 'rgb(3, 11, 29)', fontWeight: 600 }}
              className="text-[24px] mb-3 tracking-tight"
            >
              Go Live
            </h3>
            <p 
              style={{ color: 'rgb(98, 105, 125)', fontWeight: 500 }}
              className="text-[16px] leading-relaxed"
            >
              Deploy your agent across your stack and watch your repetitive tasks disappear.
            </p>
          </div>
        </div>

        {/* Dashboard Preview Section Wrapper */}
        <div className="relative">
          <div className="relative w-full max-h-[600px] md:max-h-[700px] overflow-hidden">
            <div 
              className="absolute bottom-0 left-0 right-0 h-[200px] z-30 pointer-events-none"
              style={{
                background: 'linear-gradient(to top, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.8) 40%, rgba(255, 255, 255, 0) 100%)'
              }}
            />
            <div className="bg-white rounded-[32px] md:rounded-[40px] border border-gray-100 shadow-[0_32px_128px_-16px_rgba(0,0,0,0.08)] overflow-hidden">
              <div className="flex flex-col md:flex-row h-full min-h-[600px] md:min-h-[800px]">
                {/* Sidebar */}
                <div className="w-full md:w-[240px] bg-[#f8fafc] border-r border-gray-100 p-6 flex-shrink-0">
                  <div className="flex items-center gap-3 mb-10">
                    <div className="w-8 h-8 bg-[#030303] rounded-lg flex items-center justify-center">
                      <img src="https://img.icons8.com/3d-fluency/94/rocket.png" className="w-5 h-5 grayscale invert" alt="logo" />
                    </div>
                    <span className="font-bold text-[#030b1d] text-lg">NovaUI</span>
                  </div>
                  <div className="space-y-1">
                    {['Dashboard', 'AI Agents', 'Workflows', 'Analytics', 'Settings'].map((item, i) => (
                      <div key={item} className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-default ${i === 0 ? 'bg-white text-[#476aff] shadow-sm font-bold' : 'text-[#62697d]'}`}>
                        <span className="material-symbols-outlined text-[20px]">
                          {['grid_view', 'smart_toy', 'account_tree', 'bar_chart', 'settings'][i]}
                        </span>
                        <span className="text-[14px]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Main Dashboard Content */}
                <div className="flex-grow p-4 md:p-8 flex flex-col gap-8 bg-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-[20px] font-bold text-[#030b1d]">Dashboard Overview</h4>
                      <p className="text-[14px] text-[#62697d]">Welcome back, Team Rocket</p>
                    </div>
                    <div className="flex items-center gap-2 bg-[#f8fafc] px-4 py-2 rounded-xl border border-gray-50">
                       <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                       <span className="text-[12px] font-bold text-[#030b1d]">System Live</span>
                    </div>
                  </div>

                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { label: 'Active Agents', value: '12', trend: '+2', color: '#476aff' },
                      { label: 'Tasks Auto-solved', value: '1.4k', trend: '+18%', color: '#10b981' },
                      { label: 'Cost Saved', value: '$4,250', trend: '↑', color: '#8b5cf6' }
                    ].map((stat, i) => (
                      <div key={i} className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-50">
                        <p className="text-[13px] text-[#62697d] mb-1 font-semibold">{stat.label}</p>
                        <div className="flex items-end gap-2">
                          <span className="text-[28px] font-bold text-[#030b1d] leading-none">{stat.value}</span>
                          <span className="text-[12px] font-bold mb-1" style={{ color: stat.color }}>{stat.trend}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Visual Chart Section */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Performance Graph Mock */}
                    <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-50 flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#030b1d] text-[14px]">Performance over time</span>
                        <span className="text-[12px] text-[#62697d]">Last 7 days</span>
                      </div>
                      <div className="flex items-end gap-1 h-32 pt-4">
                        {[40, 65, 55, 85, 75, 95, 80].map((h, i) => (
                          <div key={i} className="flex-1 bg-[#476aff] rounded-t-lg opacity-80 hover:opacity-100 transition-opacity" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>

                    {/* Recent Activity Section */}
                    <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-50">
                      <h5 className="font-bold text-[#030b1d] text-[14px] mb-4">Recent Activity</h5>
                      <div className="space-y-4">
                        {[
                          { action: 'Lead Scraped', time: '2m ago', icon: 'person_search' },
                          { action: 'Ticket Resolved', time: '14m ago', icon: 'check_circle' },
                          { action: 'Draft Created', time: '32m ago', icon: 'edit_note' }
                        ].map((act, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-white border border-gray-100 flex items-center justify-center">
                                <span className="material-symbols-outlined text-[18px] text-[#476aff]">{act.icon}</span>
                              </div>
                              <span className="text-[13px] font-semibold text-[#030b1d]">{act.action}</span>
                            </div>
                            <span className="text-[11px] text-[#62697d]">{act.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Full Width Table Mock */}
                  <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-50 overflow-hidden">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-bold text-[#030b1d] text-[14px]">Connected Automations</span>
                      <button className="text-[12px] font-bold text-[#476aff]">View all</button>
                    </div>
                    <div className="space-y-3">
                      {[1, 2, 3].map((item) => (
                        <div key={item} className="flex items-center justify-between p-3 bg-white rounded-2xl border border-gray-50">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#f4f7ff] rounded-xl" />
                            <div className="h-4 w-24 bg-gray-100 rounded-full" />
                          </div>
                          <div className="h-4 w-12 bg-gray-50 rounded-full" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
