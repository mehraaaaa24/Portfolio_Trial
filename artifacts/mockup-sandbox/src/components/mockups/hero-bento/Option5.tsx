import './_group.css';

export function Option5() {
  return (
    <div className="w-full lg:w-5/12 mt-8 lg:mt-0 lg:pl-12 font-sans min-h-screen bg-[#f0f2f5] p-8 flex items-center justify-center">
      <div className="w-full max-w-[440px] grid grid-cols-12 gap-4">
        
        {/* Left Column (Spans 7) - Tall Card */}
        <div className="col-span-7 bg-[#0d9488] rounded-[2rem] p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-xl mb-12">
            🌍
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-2">4+</div>
            <div className="text-sm font-bold text-white/90 leading-tight">Global Regions<br/>Managed</div>
            <div className="text-[10px] text-white/60 uppercase tracking-widest font-bold mt-3">US • LATAM<br/>EMEA • APAC</div>
          </div>
        </div>

        {/* Right Column (Spans 5) - Two Small Cards */}
        <div className="col-span-5 flex flex-col gap-4">
          <div className="flex-1 bg-white rounded-[2rem] p-5 border border-slate-100 shadow-sm flex flex-col justify-center items-center text-center group hover:border-[#0d9488]/30 transition-colors">
            <div className="text-3xl font-bold text-slate-800 mb-1 group-hover:scale-110 transition-transform">1</div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-tight">HRIS<br/>Migration</div>
          </div>
          <div className="flex-1 bg-[#0f172a] rounded-[2rem] p-5 shadow-sm flex flex-col justify-center items-center text-center group hover:bg-slate-800 transition-colors">
            <div className="text-2xl font-bold text-white mb-1 group-hover:scale-110 transition-transform">83%</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-tight">Academic<br/>Score</div>
          </div>
        </div>

      </div>
    </div>
  );
}