import React, { useState } from 'react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('screen-dashboard');

  const navigateTo = (screenId) => {
    setCurrentScreen(screenId);
  };

  return (
    <div className="min-h-screen bg-gray-900 w-full flex text-gray-900 antialiased selection:bg-indigo-100 select-none">
      
      {/* =========================================================================
           GLOBAL DESKTOP VIEWPORT FRAME LAYOUT SYSTEM (Left-hand persistent sidebar)
           ========================================================================= */}
      {currentScreen !== 'screen-auth' && (
        <aside className="hidden md:flex flex-col w-64 bg-gray-900 text-gray-400 border-r border-gray-800 shrink-0 sticky top-0 h-screen z-30">
          <div className="p-5 flex items-center gap-3 border-b border-gray-800 bg-gray-950/40">
            <div className="bg-indigo-600 p-1.5 rounded-xl text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
              </svg>
            </div>
            <h1 className="text-md font-bold text-white tracking-tight">LogisticsFlow</h1>
          </div>
          
          <nav className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto no-scrollbar">
            <button 
              onClick={() => navigateTo('screen-dashboard')}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${
                currentScreen === 'screen-dashboard' ? 'bg-[#3525C6] text-white font-bold shadow-md' : 'hover:bg-gray-800/50 hover:text-white'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
              <span>Dashboard Console</span>
            </button>

            <button 
              onClick={() => navigateTo('screen-logisticflow')}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${
                currentScreen === 'screen-logisticflow' ? 'bg-[#3525C6] text-white font-bold shadow-md' : 'hover:bg-gray-800/50 hover:text-white'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
              <span>Inventory Analytics</span>
            </button>

            <button 
              onClick={() => navigateTo('screen-skus')}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${
                currentScreen === 'screen-skus' ? 'bg-[#3525C6] text-white font-bold shadow-md' : 'hover:bg-gray-800/50 hover:text-white'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z"></path></svg>
              <span>SKUs Product Matrix</span>
            </button>

            <button 
              onClick={() => navigateTo('screen-tracking')}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${
                currentScreen === 'screen-tracking' ? 'bg-[#3525C6] text-white font-bold shadow-md' : 'hover:bg-gray-800/50 hover:text-white'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              <span>Route Tracking Logs</span>
            </button>
          </nav>

          <div className="p-4 border-t border-gray-800 bg-gray-950/20 flex flex-col gap-1">
            <button onClick={() => navigateTo('screen-profile')} className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium hover:bg-gray-800/50 hover:text-white transition-all">
              <img src="https://i.pravatar.cc/100?img=5" className="w-6 h-6 rounded-full border border-gray-700" alt="Sarah" />
              <span>Sarah Jenkins</span>
            </button>
            <button onClick={() => navigateTo('screen-auth')} className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
              <span>Sign Out</span>
            </button>
          </div>
        </aside>
      )}

      {/* =========================================================================
           RESPONSIVE VIEWPORT INJECTION CANVAS CONTAINER
           ========================================================================= */}
      <div className="flex-1 min-h-screen w-full flex flex-col bg-[#FAFAFC] relative">
        
        {/* ==========================================
             SCREEN 1: LOGIN / SIGN UP
             ========================================== */}
        {currentScreen === 'screen-auth' && (
          <div className="w-full flex flex-col min-h-screen bg-linear-to-br from-[#EEEDFF] via-[#F4F6FF] to-[#D4EAFF] relative overflow-hidden px-4 md:px-8">
            <header className="flex items-center justify-between py-8 w-full mx-auto relative z-10">
              <div className="flex items-center gap-2.5">
                <div className="bg-indigo-600 p-1.5 rounded-xl text-white shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                </div>
                <h1 className="text-xl font-bold text-indigo-900 tracking-tight">LogisticsFlow</h1>
              </div>
              <a href="#" className="text-sm font-semibold text-indigo-700 hover:text-indigo-900 transition-colors">Help Center</a>
            </header>

            <main className="flex-1 flex flex-col z-10 pb-6 justify-center w-full mx-auto">
              <div className="bg-white/40 backdrop-blur-xl border border-white/60 rounded-4xl p-6 md:p-8 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] w-full max-w-md mx-auto relative overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-b from-white/40 to-transparent pointer-events-none rounded-4xl"></div>
                <div className="relative z-10 text-center mb-8">
                  <h2 className="text-3xl font-bold text-[#111827] mb-2 tracking-tight">Get Started</h2>
                  <p className="text-[15px] text-gray-600 leading-relaxed px-2">Create your logistics hub account in seconds.</p>
                </div>
                
                <form onSubmit={(e) => { e.preventDefault(); navigateTo('screen-dashboard'); }} className="relative z-10 flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="fullName" className="text-[13px] font-bold text-gray-700 px-1">Full Name</label>
                    <div className="relative flex items-center bg-white/50 focus-within:bg-white/80 border border-white/50 focus-within:border-indigo-300 rounded-2xl transition-all shadow-sm w-full">
                      <div className="pl-4 pr-3 text-gray-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg></div>
                      <input type="text" id="fullName" placeholder="Enter your name" className="w-full bg-transparent py-3.5 pr-4 text-[14px] text-gray-900 placeholder-gray-400 outline-none font-medium" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[13px] font-bold text-gray-700 px-1">Email Address</label>
                    <div className="relative flex items-center bg-white/50 focus-within:bg-white/80 border border-white/50 focus-within:border-indigo-300 rounded-2xl transition-all shadow-sm w-full">
                      <div className="pl-4 pr-3 text-gray-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg></div>
                      <input type="email" id="email" placeholder="name@company.com" className="w-full bg-transparent py-3.5 pr-4 text-[14px] text-gray-900 placeholder-gray-400 outline-none font-medium" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="password" className="text-[13px] font-bold text-gray-700 px-1">Password</label>
                    <div className="relative flex items-center bg-white/50 focus-within:bg-white/80 border border-white/50 focus-within:border-indigo-300 rounded-2xl transition-all shadow-sm w-full">
                      <div className="pl-4 pr-3 text-gray-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg></div>
                      <input type="password" id="password" placeholder="Min. 8 characters" className="w-full bg-transparent py-3.5 pr-2 text-[14px] text-gray-900 placeholder-gray-400 outline-none font-medium" />
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-[#3525C6] hover:bg-[#2B1B9E] text-white text-[15px] font-semibold py-4 rounded-xl mt-3 transition-colors shadow-[0_4px_14px_0_rgba(53,37,198,0.39)]">Create Account</button>
                </form>

                <div className="relative z-10 flex items-center justify-center gap-3 my-7"><div className="h-px bg-gray-300/60 flex-1"></div><span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">OR</span><div className="h-px bg-gray-300/60 flex-1"></div></div>
                <p className="relative z-10 text-center text-[13px] text-gray-600 font-medium">Already have an account? <a href="#" onClick={() => navigateTo('screen-dashboard')} className="text-[#3525C6] font-bold hover:underline">Sign In</a></p>
              </div>
            </main>
          </div>
        )}

        {/* ==========================================
             SCREEN 2: MAIN FLEET DASHBOARD [source: 9]
             ========================================== */}
        {currentScreen === 'screen-dashboard' && (
          <div className="w-full flex flex-col flex-1 relative min-h-screen overflow-x-hidden p-4 md:p-8 z-10">
            <div className="absolute top-0 left-0 w-full h-162.5 bg-linear-to-b from-[#C4B5FD] via-[#DBEAFE] to-[#FAFAFC] opacity-70 pointer-events-none z-0"></div>
            <div className="absolute top-[-5%] right-[-10%] w-80 h-80 bg-[#8B5CF6] rounded-full mix-blend-multiply filter blur-[90px] opacity-30 pointer-events-none z-0"></div>
            <div className="absolute top-[15%] left-[-20%] w-72 h-72 bg-[#3B82F6] rounded-full mix-blend-multiply filter blur-[90px] opacity-20 pointer-events-none z-0"></div>

            <header className="flex items-center justify-between py-4 relative z-20 w-full md:mb-6">
              <div className="flex items-center gap-2">
                <div className="bg-[#3525C6] p-1.5 rounded-lg text-white shadow-sm md:hidden" onClick={() => navigateTo('screen-menu')}><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg></div>
                <h1 className="text-[17px] font-bold text-[#3525C6] tracking-tight md:text-2xl">Dashboard Console</h1>
              </div>
              <div className="flex items-center gap-4">
                <button className="text-[#3525C6] hover:scale-110 transition-transform"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></button>
                <div className="relative">
                  <button className="text-gray-700 hover:scale-110 transition-transform"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg></button>
                  <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-[#E7E9FE]"></div>
                </div>
                <img src="https://i.pravatar.cc/100?img=5" alt="User" className="w-7 h-7 md:w-9 md:h-9 rounded-full border-2 border-white shadow-sm cursor-pointer" onClick={() => navigateTo('screen-profile')} />
              </div>
            </header>

            <main className="flex-1 overflow-y-auto pb-24 relative z-10 no-scrollbar w-full">
              <div className="pt-2 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1 tracking-tight">Morning, Sarah</h2>
                <p className="text-[14px] md:text-base text-gray-600 leading-relaxed pr-8">Everything is moving on schedule today across 12 hubs.</p>
              </div>

              {/* Faint white borders implemented for a clean look */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div onClick={() => navigateTo('screen-tracking')} className="group bg-white/50 backdrop-blur-xl border border-white/40 rounded-3xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 animate-fade-up-1 cursor-pointer flex flex-col justify-between h-48">
                  <div className="flex justify-between items-start">
                    <div className="bg-[#E0E7FF] p-2.5 rounded-xl text-[#3525C6] group-hover:bg-[#3525C6] group-hover:text-white transition-colors duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>
                    </div>
                    <span className="bg-green-100/80 text-green-700 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">+12.5%</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-0.5">Total Shipments</p>
                    <p className="text-3xl md:text-4xl font-bold text-gray-900">1,284</p>
                  </div>
                  <div className="flex items-end justify-between h-12 gap-1.5 w-full">
                    <div className="w-full bg-[#A5B4FC] rounded-t-sm h-[30%] hover:h-[40%] hover:bg-[#3525C6] transition-all duration-300"></div>
                    <div className="w-full bg-[#A5B4FC] rounded-t-sm h-[45%] hover:h-[55%] hover:bg-[#3525C6] transition-all duration-300"></div>
                    <div className="w-full bg-[#A5B4FC] rounded-t-sm h-[20%] hover:h-[30%] hover:bg-[#3525C6] transition-all duration-300"></div>
                    <div className="w-full bg-[#3525C6] rounded-t-sm h-[80%] shadow-md transition-all duration-300"></div>
                  </div>
                </div>

                <div onClick={() => navigateTo('screen-skus')} className="group bg-white/50 backdrop-blur-xl border border-white/40 rounded-3xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 animate-fade-up-2 cursor-pointer flex flex-col justify-between h-48">
                  <div className="flex justify-between items-start">
                    <div className="bg-[#E0FCF8] p-2.5 rounded-xl text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                    </div>
                    <span className="bg-[#E0E7FF]/80 text-[#3525C6] text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">In Transit</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-0.5">Active Orders</p>
                    <p className="text-3xl md:text-4xl font-bold text-gray-900">432</p>
                  </div>
                  <div className="flex gap-3 text-sm">
                    <div className="flex-1 bg-white/60 backdrop-blur-sm rounded-xl py-1.5 border border-white/40 text-center font-bold text-[#3525C6]">84 <span className="block text-[9px] text-gray-400 uppercase">Express</span></div>
                    <div className="flex-1 bg-white/60 backdrop-blur-sm rounded-xl py-1.5 border border-white/40 text-center font-bold text-gray-800">348 <span className="block text-[9px] text-gray-400 uppercase">Standard</span></div>
                  </div>
                </div>

                <div onClick={() => navigateTo('screen-logisticflow')} className="group bg-white/50 backdrop-blur-xl border border-white/40 rounded-3xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 animate-fade-up-3 cursor-pointer flex flex-col justify-between h-48 md:col-span-2 lg:col-span-1">
                  <div className="flex justify-between items-start">
                    <div className="bg-[#F3E8FF] p-2.5 rounded-xl text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    </div>
                    <span className="bg-yellow-100/80 text-yellow-700 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">Optimal</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-0.5">Inventory Health</p>
                    <p className="text-3xl md:text-4xl font-bold text-gray-900">96.4%</p>
                  </div>
                  <div className="flex items-center gap-3"><div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-linear-to-r from-[#3525C6] to-[#3B82F6] rounded-full w-[96%] relative"><div className="absolute inset-0 bg-white/20 w-full h-full animate-shimmer"></div></div></div><span className="text-[11px] text-gray-500 font-medium">Low risk</span></div>
                </div>
              </div>

              {/* Faint / Dim borders and line updates applied to cards below */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Recent Activity List Layout */}
                <div className="bg-white rounded-3xl p-6 border border-white/40 lg:col-span-2 shadow-sm">
                  <div className="flex justify-between items-center mb-5 border-b border-gray-900/5 pb-3">
                    <h3 className="text-lg font-bold text-gray-900 tracking-tight">Recent Activity Logs</h3>
                    <a href="#" className="text-[13px] font-semibold text-[#3525C6] hover:underline">View All →</a>
                  </div>
                  <div className="flex flex-col gap-3">
                    <article className="group flex items-start gap-4 p-3 rounded-2xl hover:bg-gray-50/80 transition-colors cursor-pointer" onClick={() => navigateTo('screen-tracking')}>
                      <div className="bg-[#F3E8FF] p-2.5 rounded-full text-purple-600"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg></div>
                      <div className="flex-1"><h4 className="text-sm font-bold text-gray-900 leading-tight">Priority Shipment #8921 dispatched</h4><p className="text-xs text-gray-500 mt-0.5">To Berlin Hub via Global Freight Routing Channel</p></div>
                      <div className="text-right text-xs text-gray-400"><p>2 mins ago</p><span className="bg-[#E0E7FF] text-[#3525C6] text-[10px] font-bold px-2 py-0.5 rounded mt-1 inline-block">Urgent</span></div>
                    </article>
                    <article className="group flex items-start gap-4 p-3 rounded-2xl hover:bg-gray-50/80 transition-colors cursor-pointer" onClick={() => navigateTo('screen-skus')}>
                      <div className="bg-[#E0FCF8] p-2.5 rounded-full text-teal-600"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg></div>
                      <div className="flex-1"><h4 className="text-sm font-bold text-gray-900 leading-tight">Inventory Alert: SKU-4492</h4><p className="text-xs text-gray-500 mt-0.5">Stock drops below 15% safety threshold in San Jose</p></div>
                      <div className="text-right text-xs text-gray-400"><p>1 hour ago</p><span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded mt-1 inline-block">Alert</span></div>
                    </article>
                  </div>
                </div>

                {/* Hub Map Component with white/40 border wrap refinement */}
                <div className="bg-white rounded-3xl p-6 border border-white/40 shadow-sm flex flex-col justify-between">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-900/5 pb-3">Hub Map</h3>
                  <div className="w-full h-44 bg-gray-100 rounded-[20px] relative overflow-hidden group">
                    <img src="https://placehold.co/400x300/a3d1d1/ffffff?text=Live+Map+View" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Map" />
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-white/70 backdrop-blur-md border border-white/40 rounded-xl p-3 flex justify-between items-center shadow-md">
                      <div><p className="text-[9px] font-bold text-[#3525C6] uppercase">Current Fleet Focus</p><p className="text-sm font-bold text-gray-900">Chicago Depot</p></div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 mt-4 text-sm font-medium border-t border-gray-900/5 pt-3">
                    <div className="flex justify-between"><span>Active Drivers</span><span className="font-bold text-gray-900">142 Logs</span></div>
                    <div className="flex justify-between"><span>Fuel Yield Efficiency</span><span className="font-bold text-teal-500">92%</span></div>
                  </div>
                </div>

              </div>
            </main>

            <button onClick={() => navigateTo('screen-fab-action')} className="fixed bottom-20 md:bottom-8 right-6 bg-[#3525C6] text-white p-4 rounded-full shadow-lg z-30 animate-pulse-soft hover:scale-110 transition-transform"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"></path></svg></button>
            
            {/* Mobile Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center pb-safe z-20 shadow-md">
              <button onClick={() => navigateTo('screen-dashboard')} className="flex flex-col items-center gap-1 text-[#3525C6] font-bold text-[10px]"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm0 2h10v7h-2l-1 2H8l-1-2H5V5z" clip-rule="evenodd"></path></svg>Dashboard</button>
              <button onClick={() => navigateTo('screen-logisticflow')} className="flex flex-col items-center gap-1 text-gray-400 text-[10px]"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>Inventory</button>
              <button onClick={() => navigateTo('screen-skus')} className="flex flex-col items-center gap-1 text-gray-400 text-[10px]"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z"></path></svg>SKUs</button>
              <button onClick={() => navigateTo('screen-tracking')} className="flex flex-col items-center gap-1 text-gray-400 text-[10px]"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>Tracking</button>
            </nav>
          </div>
        )}

        {/* ==========================================
             SCREEN 3: OVERLAY DRAWER NAV MENU
             ========================================== */}
        {currentScreen === 'screen-menu' && (
          <div className="fixed inset-0 bg-[#F9FAFC] z-50 flex flex-col p-6 md:hidden">
            <header className="flex items-center justify-between pb-5 border-b border-gray-900/5 mb-6 bg-white/40">
              <div className="flex items-center gap-3">
                <button onClick={() => navigateTo('screen-dashboard')} className="text-gray-600 font-bold text-xl">✕</button>
                <h1 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Navigation matrix</h1>
              </div>
            </header>
            <main className="flex-1 flex flex-col gap-2">
              <button onClick={() => navigateTo('screen-dashboard')} className="w-full text-left p-4 rounded-xl font-bold bg-indigo-50 text-[#3525C6]">Dashboard</button>
              <button onClick={() => navigateTo('screen-logisticflow')} className="w-full text-left p-4 rounded-xl font-medium text-gray-600 hover:bg-gray-100">Inventory Specs</button>
              <button onClick={() => navigateTo('screen-skus')} className="w-full text-left p-4 rounded-xl font-medium text-gray-600 hover:bg-gray-100">SKUs Profile</button>
              <button onClick={() => navigateTo('screen-tracking')} className="w-full text-left p-4 rounded-xl font-medium text-gray-600 hover:bg-gray-100">Tracking Board</button>
            </main>
          </div>
        )}

        {/* ==========================================
             SCREEN 4: PRODUCT SKUs MATRIX LIST [source: 13]
             ========================================== */}
        {currentScreen === 'screen-skus' && (
          <div className="w-full flex flex-col flex-1 relative bg-[#F6F6FB] p-4 md:p-8 z-10">
            <header className="flex items-center justify-between py-4 border-b border-gray-900/5 bg-transparent mb-6">
              <div className="flex items-center gap-4">
                <button onClick={() => navigateTo('screen-menu')} className="text-[#3525C6] font-bold text-xl md:hidden">☰</button>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight md:text-2xl">SKUs Index</h1>
              </div>
              <img src="https://i.pravatar.cc/100?img=5" className="w-7 h-7 md:w-9 md:h-9 rounded-full border border-white shadow-sm cursor-pointer" onClick={() => navigateTo('screen-profile')} />
            </header>

            <main className="flex-1 overflow-y-auto pb-24 no-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* SKU Item 1 Card */}
                <div onClick={() => navigateTo('screen-logisticflow')} className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl p-5 shadow-sm cursor-pointer hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-3"><span className="text-[#3525C6] text-[12px] font-bold tracking-wide">AU_BBC1</span><span className="bg-[#E4E9FC] text-[#3525C6] text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-md tracking-wider">Standard</span></div>
                    <h2 className="text-[17px] font-bold text-gray-900 leading-snug w-[85%] mb-5">Bloat Banisher Health Supplement...</h2>
                    <div className="flex flex-col gap-3 text-sm border-b border-gray-900/5 pb-4 mb-4">
                      <div className="flex justify-between"><span className="text-gray-500">Barcode</span><span className="font-medium">BBC1</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Dimensions</span><span className="font-medium">0 × 0 × 0 cm</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Weight</span><span className="font-medium">0.5 kg</span></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-xs font-semibold text-[#3525C6]"><span>Open logistical constraints</span><span>Details →</span></div>
                </div>

                {/* SKU Item 2 Card */}
                <div onClick={() => navigateTo('screen-logisticflow')} className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl p-5 shadow-sm cursor-pointer hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-3"><span className="text-teal-700 text-[12px] font-bold tracking-wide">AU_BBC2</span><span className="bg-[#D9F4F6] text-teal-800 text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-md tracking-wider">Bundle</span></div>
                    <h2 className="text-[17px] font-bold text-gray-900 leading-snug w-[90%] mb-5">Rest & Recovery Magnesium...</h2>
                    <div className="flex flex-col gap-3 text-sm border-b border-gray-900/5 pb-4 mb-4">
                      <div className="flex justify-between"><span className="text-gray-500">Barcode</span><span className="font-medium">BBC6</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Dimensions</span><span className="font-medium">12 × 12 × 18 cm</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Weight</span><span className="font-medium">1.2 kg</span></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-600 shadow-[0_0_0_3px_rgba(220,38,38,0.1)]"></div><span className="text-red-600 text-[12px] font-bold">Low Stock</span></div>
                    <button className="text-teal-700 text-[13px] font-semibold hover:underline">Restock ↻</button>
                  </div>
                </div>

                {/* SKU Item 3 Card */}
                <div className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl shadow-sm overflow-hidden flex flex-col justify-between">
                  <div className="h-40 w-full bg-[#E5E7EB] relative overflow-hidden"><img src="https://placehold.co/400x250/cbd5e1/475569?text=Aurora+Supplement" className="w-full h-full object-cover" alt="Aurora" /></div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[#3525C6] text-[12px] font-bold tracking-wide block mb-1">AU_BBC9</span>
                      <h2 className="text-[17px] font-bold text-gray-900 leading-snug mb-4">Deep Focus Nootropic Complex</h2>
                    </div>
                    <div className="flex justify-between items-center text-[13px] pt-4 border-t border-gray-900/5"><span className="text-gray-500">Active Subscriptions</span><span className="text-gray-900 font-bold">1,240</span></div>
                  </div>
                </div>

                {/* Simulation Control Block */}
                <div className="bg-linear-to-br from-[#E2E8FF] via-[#E8EDFF] to-[#D6E0FF] border border-white/40 rounded-4xl p-6 shadow-sm relative overflow-hidden md:col-span-2 lg:col-span-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Inventory Simulation Hub</h3>
                  <p className="text-sm text-[#3525C6] leading-relaxed mb-6">Run immediate predictive algorithms to forecast stock-out parameters across APAC regional depots directly.</p>
                  <div className="flex gap-3"><button className="flex-1 bg-[#3525C6] text-white font-bold py-3 text-xs rounded-xl shadow">Launch Simulator</button></div>
                </div>

              </div>
            </main>

            {/* Replicated Dynamic Footer Component Links */}
            <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center pb-safe z-20 shadow-md">
              <button onClick={() => navigateTo('screen-dashboard')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#3525C6] text-[10px]"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>Dashboard</button>
              <button onClick={() => navigateTo('screen-logisticflow')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#3525C6] text-[10px]"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>Inventory</button>
              <button onClick={() => navigateTo('screen-skus')} className="flex flex-col items-center gap-1 text-[#3525C6] font-bold text-[10px]"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm0 2h10v7h-2l-1 2H8l-1-2H5V5z" clip-rule="evenodd"></path></svg>SKUs</button>
              <button onClick={() => navigateTo('screen-tracking')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#3525C6] text-[10px]"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>Tracking</button>
            </nav>
          </div>
        )}

        {/* ==========================================
             SCREEN 5: ORDER TRACKING CORE VIEW [source: 14]
             ========================================== */}
        {currentScreen === 'screen-tracking' && (
          <div className="w-full flex flex-col flex-1 relative bg-[#F4F6FB] p-4 md:p-8 z-10">
            <header className="flex items-center justify-between py-4 bg-transparent border-b border-gray-900/5 mb-6">
              <div className="flex items-center gap-3">
                <button onClick={() => navigateTo('screen-menu')} className="text-gray-700 font-bold text-xl md:hidden">☰</button>
                <h1 className="text-lg md:text-2xl font-bold text-gray-900 tracking-tight">Route Logs: UK#2337</h1>
              </div>
              <img src="https://i.pravatar.cc/100?img=5" className="w-7 h-7 md:w-9 md:h-9 rounded-full border border-white shadow-sm cursor-pointer" onClick={() => navigateTo('screen-profile')} />
            </header>

            <main className="flex-1 overflow-y-auto pb-24 no-scrollbar">
              <div className="w-full bg-white border border-white/40 p-6 rounded-3xl shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <div className="bg-[#FAFAFC] rounded-2xl p-5 border border-white/40 shadow-sm mb-6 relative overflow-hidden">
                    <h2 className="text-[17px] font-bold text-gray-900 mb-0.5">Your order is on the way</h2>
                    <p className="text-[13px] text-gray-500 mb-4">2 shipments · Arriving tomorrow</p>
                    <div className="flex gap-1.5 w-full relative z-10">
                      <div className="h-1.5 flex-1 bg-[#3525C6] rounded-full"></div>
                      <div className="h-1.5 flex-1 bg-[#3525C6] rounded-full"></div>
                      <div className="h-1.5 flex-1 bg-[#3525C6] rounded-full relative overflow-hidden"><div className="absolute inset-0 bg-white/40 animate-shimmer"></div></div>
                      <div className="h-1.5 flex-1 bg-[#DCE3FB] rounded-full"></div>
                    </div>
                  </div>

                  <div className="relative border-l border-gray-200/80 ml-5 pl-6 pb-4">
                    <div className="relative mb-2">
                      <div className="absolute -left-11.25 top-0 w-10 h-10 bg-linear-to-br from-[#3B82F6] to-[#2563EB] rounded-full flex items-center justify-center text-white shadow-lg z-10 ring-4 ring-white/50"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path></svg></div>
                      <div className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.08)] rounded-2xl p-4">
                        <div className="flex items-center gap-2 mb-4"><h3 className="text-[15px] font-bold text-gray-900">Shipment 1</h3><span className="bg-blue-50/80 border border-blue-100 text-blue-600 text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">In Progress</span></div>
                        <div className="flex flex-col gap-2.5 text-sm">
                          <div className="flex items-center gap-2"><span className="text-[12px] text-gray-500 w-28">Delivery via:</span><span className="text-[13px] font-semibold text-gray-900">Royal Mail (Standard Line)</span></div>
                          <div className="flex items-center gap-2"><span className="text-[12px] text-gray-500 w-28">Est. delivery:</span><span className="text-[13px] font-semibold text-gray-900">2-3 business days</span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Secondary details row for structural matching inside tracking flow */}
                <div className="bg-gray-50 rounded-2xl p-5 border border-white/40 shadow-inner flex flex-col gap-4">
                  <h4 className="font-bold text-gray-900 text-sm border-b border-gray-900/5 pb-2">Logistics Flow Transit Milestones</h4>
                  <div className="border-l-2 border-gray-200/70 flex flex-col gap-4 pl-4">
                    <div><p className="text-xs font-bold text-gray-700">Order Packed & Ready</p><p className="text-[11px] text-gray-400">Warehouse Hub, London</p></div>
                    <div><p className="text-xs font-bold text-blue-600">Handed to Royal Mail Courier</p><p className="text-[11px] text-gray-400">Scanned at local depot</p></div>
                  </div>
                </div>
              </div>
            </main>

            {/* Replicated Dynamic Footer Component Links */}
            <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center pb-safe z-20 shadow-md">
              <button onClick={() => navigateTo('screen-dashboard')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#3525C6] text-[10px]"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>Dashboard</button>
              <button onClick={() => navigateTo('screen-logisticflow')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#3525C6] text-[10px]"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>Inventory</button>
              <button onClick={() => navigateTo('screen-skus')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#3525C6] text-[10px]"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z"></path></svg></button>
              <button onClick={() => navigateTo('screen-tracking')} className="flex flex-col items-center gap-1 text-[#3525C6] font-bold text-[10px]"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>Tracking</button>
            </nav>
          </div>
        )}

        {/* ==========================================
             SCREEN 6: INVENTORY LOGISTICS SPEC VIEW [source: 10]
             ========================================== */}
        {currentScreen === 'screen-logisticflow' && (
          <div className="w-full flex flex-col flex-1 relative bg-linear-to-b from-[#F0F5FF] via-[#F4F2FF] to-[#EBE4FF] p-4 md:p-8 z-10 min-h-screen">
            <header className="flex items-center justify-between py-4 bg-white/50 backdrop-blur-md border-b border-gray-100 sticky top-0 z-20 rounded-xl px-4 shadow-sm mb-6">
              <div className="flex items-center gap-3">
                <button onClick={() => navigateTo('screen-dashboard')} className="text-indigo-800 font-bold text-lg hover:scale-110 transition-transform">←</button>
                <h1 className="text-lg font-bold text-indigo-900 tracking-tight">LogisticsFlow Specs</h1>
              </div>
              <img src="https://i.pravatar.cc/100?img=5" className="w-7 h-7 rounded-full border border-white shadow-sm cursor-pointer" onClick={() => navigateTo('screen-profile')} />
            </header>

            <main className="flex-1 overflow-y-auto no-scrollbar w-full pb-24">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm border border-white/40">
                  <nav className="text-[10px] text-gray-500 mb-3 font-medium">Inventory &gt; Supplements &gt; <span className="text-indigo-800 font-semibold">Bloat Banisher</span></nav>
                  <h2 className="text-[19px] font-bold text-gray-900 leading-tight mb-2">Bloat Banisher Health Supplement</h2>
                  <p className="text-[13px] text-gray-500 mb-4 leading-relaxed">Advanced digestive enzyme complex with probiotics.</p>
                  <div className="flex items-baseline gap-2 mb-5"><span className="text-2xl font-bold text-indigo-700">$42.00</span><span className="text-sm text-gray-400 line-through">$54.99</span></div>
                  <div className="mb-5">
                    <div className="flex justify-between text-[12px] font-semibold mb-2"><span className="text-gray-700">Warehouse Stock</span><span className="text-gray-900">1,248 Units</span></div>
                    <div className="w-full bg-indigo-50 rounded-full h-2 mb-1"><div className="bg-indigo-700 h-2 rounded-full" style={{ width: '75%' }}></div></div>
                    <p className="text-[10px] text-gray-400 italic">Replenished 2 days ago</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-semibold py-2.5 rounded-xl">Restock</button>
                    <button className="flex-1 bg-white border border-gray-200 text-gray-700 text-sm font-semibold py-2.5 rounded-xl">Edit SKU</button>
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-white/40">
                    <h3 className="text-[11px] font-bold text-gray-800 uppercase tracking-wider mb-4 border-b border-gray-900/5 pb-2">Logistics Specs</h3>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-blue-50 p-2.5 rounded-lg text-blue-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path></svg></div>
                        <div><p className="text-[11px] text-gray-400">Weight</p><p className="text-[13px] font-medium text-gray-900">0.45 kg / Unit</p></div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="bg-blue-50 p-2.5 rounded-lg text-blue-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg></div>
                        <div><p className="text-[11px] text-gray-400">Dimensions</p><p className="text-[13px] font-medium text-gray-900">12 × 6 × 6 cm</p></div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-white/40">
                    <h3 className="text-[13px] font-bold text-gray-900 mb-2 border-b border-gray-900/5 pb-2">Storage Node</h3>
                    <div className="bg-gray-50 rounded-xl p-4"><p className="text-xl font-bold text-gray-900">Zone A-12</p><p className="text-xs text-gray-500">Rack 4, Shelf B</p></div>
                  </div>
                </div>
              </div>
            </main>

            {/* Replicated Dynamic Footer Component Links */}
            <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center pb-safe z-20 shadow-md">
              <button onClick={() => navigateTo('screen-dashboard')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#3525C6] text-[10px]"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>Dashboard</button>
              <button onClick={() => navigateTo('screen-logisticflow')} className="flex flex-col items-center gap-1 text-[#3525C6] font-bold text-[10px]"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm0 2h10v7h-2l-1 2H8l-1-2H5V5z" clip-rule="evenodd"></path></svg>Inventory</button>
              <button onClick={() => navigateTo('screen-skus')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#3525C6] text-[10px]"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z"></path></svg></button>
              <button onClick={() => navigateTo('screen-tracking')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#3525C6] text-[10px]"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>Tracking</button>
            </nav>
          </div>
        )}

        {/* ==========================================
             SCREEN 7: QUICK ACTIONS MODAL OVERLAY OVERVIEW
             ========================================== */}
        {currentScreen === 'screen-fab-action' && (
          <div className="w-full flex-col flex-1 min-h-screen bg-linear-to-tr from-[#3525C6] to-[#4F46E5] text-white p-6 flex justify-center items-center relative z-40">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 w-full max-w-sm text-center">
              <h2 className="text-xl font-bold mb-2">Create New Shipment Logs</h2>
              <p className="text-sm text-indigo-100 mb-6">Initialize immediate tracking workflows across cross-border hubs cleanly.</p>
              <div className="flex gap-4">
                <button onClick={() => navigateTo('screen-dashboard')} className="flex-1 bg-white/20 py-3 rounded-xl font-bold text-sm">Cancel</button>
                <button onClick={() => navigateTo('screen-tracking')} className="flex-1 bg-white text-[#3525C6] font-bold py-3 rounded-xl shadow text-sm">Open Tracker</button>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
             SCREEN 8: PROFILE SPEC DEEP VIEW
             ========================================== */}
        {currentScreen === 'screen-profile' && (
          <div className="w-full flex-col flex-1 min-h-screen bg-linear-to-br from-[#FAFAFC] to-[#F3F4F8] p-6 flex justify-center items-center relative z-40">
            <div className="bg-white border border-white/40 rounded-3xl p-8 max-w-sm w-full text-center shadow-md">
              <img src="https://i.pravatar.cc/100?img=5" className="w-24 h-24 rounded-full border-4 border-white shadow mx-auto mb-4" alt="Sarah" />
              <h2 className="text-2xl font-bold text-gray-900">Sarah Jenkins</h2>
              <p className="text-sm text-gray-500 mb-6">Global Fleet Logistics Manager</p>
              <div className="text-left flex flex-col gap-2.5 bg-gray-50 p-4 rounded-xl text-sm font-medium text-gray-700 mb-6">
                <div className="flex justify-between"><span>Assigned Hubs</span><span className="text-indigo-600 font-bold">12 Operational</span></div>
                <div className="flex justify-between"><span>Security Clearance</span><span className="text-teal-600 font-bold">Level 4 Tier</span></div>
              </div>
              <div className="flex gap-4">
                <button onClick={() => navigateTo('screen-dashboard')} className="flex-1 bg-gray-100 font-bold py-3 text-sm rounded-xl text-gray-700">Back</button>
                <button onClick={() => navigateTo('screen-auth')} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 text-sm rounded-xl transition-colors">Sign Out</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}