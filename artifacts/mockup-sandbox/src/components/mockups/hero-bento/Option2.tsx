import './_group.css';

export function Option2() {
  return (
    <div className="w-full lg:w-5/12 mt-8 lg:mt-0 lg:pl-12 font-sans min-h-screen bg-[#f0f2f5] p-8 flex items-center justify-center">
      <div className="w-full max-w-[440px] flex flex-col gap-4">
        
        {/* Vertical Split Layout */}
        <div className="grid grid-cols-2 gap-4">
          
          {/* Tall Left Column */}
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-[2rem] p-6 md:p-8 border border-slate-100 shadow-sm flex-grow flex flex-col justify-center text-center group hover:border-[#0d9488]/30 transition-all">
              <div className="text-5xl font-bold text-[#0d9488] mb-3 group-hover:-translate-y-1 transition-transform">1</div>
              <div className="text-sm font-bold text-slate-800 mb-1 leading-tight">Full System<br/>Migration</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-2">BambooHR → Zoho</div>
            </div>
            
            <div className="bg-[#0f172a] rounded-[2rem] p-6 border border-white/5 shadow-sm text-center group hover:bg-[#1e293b] transition-colors">
              <div className="text-3xl font-bold text-white mb-1">4+</div>
              <div className="text-xs text-slate-400 font-medium">Global Regions</div>
            </div>
          </div>

          {/* Tall Right Column */}
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm text-center group hover:shadow-md transition-all">
              <div className="text-3xl font-bold text-slate-900 mb-1 group-hover:scale-105 transition-transform">83%</div>
              <div className="text-xs text-slate-500 font-medium">Academic Score</div>
            </div>
            
            <div className="bg-white rounded-[2rem] p-6 md:p-8 border border-slate-100 shadow-sm flex-grow flex flex-col items-center justify-center text-center relative overflow-hidden group">
              <div className="w-full h-full absolute inset-0 bg-gradient-to-br from-[#f0fdf4] to-transparent opacity-50 pointer-events-none" />
              <div className="w-16 h-16 bg-white shadow-sm border border-slate-100 rounded-full flex items-center justify-center text-2xl mb-4 relative z-10 group-hover:rotate-12 transition-transform">
                ⚡
              </div>
              <div className="text-sm font-bold text-slate-800 relative z-10 leading-tight">Workflow<br/>Automations</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}