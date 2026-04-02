import './_group.css';

export function Option1() {
  return (
    <div className="w-full lg:w-5/12 mt-8 lg:mt-0 lg:pl-12 font-sans min-h-screen bg-[#f0f2f5] p-8 flex items-center justify-center">
      <div className="w-full max-w-[440px] flex flex-col gap-4">
        
        {/* Large Highlight Card */}
        <div className="bg-[#0d9488] text-white rounded-[2.5rem] p-8 md:p-10 shadow-lg relative overflow-hidden group">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent" />
          
          <div className="relative z-10 flex flex-col justify-between h-full min-h-[160px]">
            <div className="bg-white/20 w-fit px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
              Key Achievement
            </div>
            <div>
              <div className="text-5xl font-bold mb-2 flex items-baseline gap-2">
                1 <span className="text-xl font-medium opacity-80">Full Migration</span>
              </div>
              <p className="text-white/80 font-medium text-sm">BambooHR to Zoho People across a globally distributed workforce.</p>
            </div>
          </div>
        </div>

        {/* Small Metrics Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-[2rem] p-6 md:p-8 border border-slate-100 shadow-sm flex flex-col group hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform bg-[#dbeafe] text-[#1e40af]">
              🎓
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">83%</div>
            <div className="text-xs font-bold text-slate-500 leading-tight">Academic Score</div>
          </div>
          
          <div className="bg-white rounded-[2rem] p-6 md:p-8 border border-slate-100 shadow-sm flex flex-col group hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform bg-[#f3e8ff] text-[#6b21a8]">
              🌍
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">4+</div>
            <div className="text-xs font-bold text-slate-500 leading-tight">Regions Managed</div>
          </div>
        </div>

      </div>
    </div>
  );
}