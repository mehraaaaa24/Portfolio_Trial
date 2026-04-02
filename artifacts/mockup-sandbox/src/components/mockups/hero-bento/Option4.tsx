import './_group.css';

export function Option4() {
  return (
    <div className="w-full lg:w-5/12 mt-8 lg:mt-0 lg:pl-12 font-sans min-h-screen bg-[#f0f2f5] p-8 flex items-center justify-center">
      <div className="w-full max-w-[440px] flex flex-col items-center">
        
        {/* Large Central Hero Card */}
        <div className="bg-white w-full rounded-[2.5rem] p-10 border border-slate-100 shadow-lg text-center flex flex-col items-center relative overflow-hidden group z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-[#f0fdf4]/50 to-transparent pointer-events-none" />
          <div className="w-20 h-20 rounded-full bg-white shadow-sm border border-slate-100 text-[#166534] flex items-center justify-center text-3xl mb-6 relative z-10 group-hover:rotate-180 transition-transform duration-700">
            🔄
          </div>
          <div className="text-4xl font-bold text-slate-800 mb-2 relative z-10">1 Migration</div>
          <div className="text-sm font-bold text-[#0d9488] uppercase tracking-widest relative z-10">BambooHR → Zoho People</div>
        </div>

        {/* Floating Pills Below */}
        <div className="flex flex-col sm:flex-row gap-4 w-full -mt-6 z-20 px-4">
          <div className="flex-1 bg-[#0f172a] rounded-full p-4 shadow-xl flex items-center justify-center gap-3 text-white hover:-translate-y-1 transition-transform">
            <span className="text-xl font-bold">83%</span>
            <span className="text-xs text-slate-300 font-medium leading-tight">Academic<br/>Score</span>
          </div>
          <div className="flex-1 bg-white rounded-full p-4 shadow-xl border border-slate-100 flex items-center justify-center gap-3 text-slate-800 hover:-translate-y-1 transition-transform">
            <span className="text-xl font-bold text-[#0d9488]">4+</span>
            <span className="text-xs text-slate-500 font-medium leading-tight">Global<br/>Regions</span>
          </div>
        </div>

      </div>
    </div>
  );
}