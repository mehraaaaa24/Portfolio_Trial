import './_group.css';

export function Current() {
  return (
    <div className="w-full lg:w-5/12 grid grid-cols-2 gap-4 mt-8 lg:mt-0 lg:pl-12 font-sans min-h-screen bg-[#f0f2f5] p-8 flex items-center justify-center">
      <div className="w-full max-w-[440px] grid grid-cols-2 gap-4">
        {/* Top wide card */}
        <div className="col-span-2 bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center gap-6 group">
          <div className="w-16 h-16 rounded-full bg-[#f0fdf4] text-[#166534] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shrink-0">
            🔄
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-800 mb-1">1 Migration</div>
            <div className="text-sm font-bold text-slate-500">BambooHR → Zoho People</div>
          </div>
        </div>

        {/* Bottom left card */}
        <div className="bg-[#0f172a] rounded-[2rem] p-6 lg:p-8 shadow-sm flex flex-col justify-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="text-4xl font-bold text-white mb-2 relative z-10 group-hover:scale-105 transition-transform origin-left">83%</div>
          <div className="text-sm font-bold text-slate-300 relative z-10 leading-tight">Academic Score</div>
          <div className="text-xs text-slate-400 mt-1 relative z-10">BBA-HR Graduate</div>
        </div>

        {/* Bottom right card */}
        <div className="bg-white rounded-[2rem] p-6 lg:p-8 border border-slate-100 shadow-sm flex flex-col justify-center group hover:border-[#0d9488]/30 transition-colors">
          <div className="text-4xl font-bold text-[#0d9488] mb-2 group-hover:scale-105 transition-transform origin-left">4+</div>
          <div className="text-sm font-bold text-slate-800 leading-tight">Regions</div>
          <div className="text-xs text-slate-500 mt-1">US, LATAM, EMEA, APAC</div>
        </div>
      </div>
    </div>
  );
}