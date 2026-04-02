import './_group.css';

export function Option3() {
  return (
    <div className="w-full lg:w-5/12 mt-8 lg:mt-0 lg:pl-12 font-sans min-h-screen bg-[#f0f2f5] p-8 flex items-center justify-center">
      <div className="w-full max-w-[440px] flex flex-col gap-4">
        
        {/* Stacked Horizontal Rows Layout */}
        <div className="bg-white rounded-[2rem] p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center gap-6 group">
          <div className="w-14 h-14 rounded-full bg-[#f0fdf4] text-[#166534] flex items-center justify-center text-xl group-hover:scale-110 transition-transform shrink-0">
            🔄
          </div>
          <div className="flex-grow pr-4">
            <div className="text-xl font-bold text-slate-800 mb-0.5">1 Migration</div>
            <div className="text-xs font-bold text-slate-500">BambooHR → Zoho People</div>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center gap-6 group">
          <div className="w-14 h-14 rounded-full bg-[#dbeafe] text-[#1e40af] flex items-center justify-center text-xl group-hover:scale-110 transition-transform shrink-0">
            🎓
          </div>
          <div className="flex-grow pr-4">
            <div className="text-xl font-bold text-slate-800 mb-0.5">83% Academic</div>
            <div className="text-xs font-bold text-slate-500">BBA-HR Graduate</div>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center gap-6 group">
          <div className="w-14 h-14 rounded-full bg-[#f3e8ff] text-[#6b21a8] flex items-center justify-center text-xl group-hover:scale-110 transition-transform shrink-0">
            🌍
          </div>
          <div className="flex-grow pr-4">
            <div className="text-xl font-bold text-slate-800 mb-0.5">4+ Regions</div>
            <div className="text-xs font-bold text-slate-500">US, LATAM, EMEA, APAC</div>
          </div>
        </div>

      </div>
    </div>
  );
}