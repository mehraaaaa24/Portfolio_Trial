import { Badge } from "@/components/ui/badge";

export function MyStory() {
  return (
    <section id="about" className="py-[50px] md:py-[72px] bg-white">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-16 items-center md:items-start w-full">
          
          <div className="w-full md:w-2/5 flex flex-col items-center shrink-0">
            <div className="w-[270px] h-[270px] md:w-[360px] md:h-[360px] rounded-full md:rounded-[2.5rem] border-4 border-[#0d9488]/10 overflow-hidden bg-slate-50 mb-4 flex items-center justify-center relative shadow-sm">
              <img 
                src="/profile.jpeg" 
                alt="Vibhuti Minghlani" 
                className="w-full h-full object-cover object-[center_30%] scale-[1.6]"
              />
            </div>
          </div>

          <div className="w-full md:w-3/5 space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 tracking-tight">My Story</h2>
            
            <div className="space-y-4 text-slate-600 leading-relaxed font-light text-[15px] md:text-[17px]">
              <p>
                I was 16 when I realised I did not want to be an English Professor anymore, I wanted to be someone else, doing something not so monotonous. I explored different career options: journalism, psychology, law and ended up reading about HR and falling in love with it. I knew I had always been a great communicator, and I loved talking to people and solving problems, so I put my dream of Delhi University away and enrolled in BBA at a Technological University (stupid, right?).
              </p>
              <p>
                But this stupid move gave me the chance to do internships and grow in a tech environment, which I'd have never gotten had I gone with the original plan. I learnt about ATS, full cycle recruitment, employee relations, contract documentation, the difference between contracts and addenda.
              </p>
              <p>
                One random day in January 2026, I discovered Replit and created my first website, and I realised I loved Tech more than I knew, so I started learning and building towards automations and AI in Human Resources.
              </p>
              <p>
                I have 1.5+ years of experience, where I hired from 4 diverse regions, recruited 20+ new hires, managed end-to-end recruitment, handled workplace conflicts and introduced diversity initiatives in my current role. My current goal is to work in an environment which is a pioneer in automating HR processes across all domains, increase efficiency and reduce the manual repetitive tasks.
              </p>
              <p className="pt-2 font-medium text-slate-700">
                Regards, <br />
                Vibhuti Minghlani
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="px-4 py-2 bg-[#f0fdf4] text-[#0d9488] rounded-full text-sm font-semibold w-fit shadow-sm border border-[#0d9488]/10">
                📚 Learning Spanish (very slowly)
              </div>
              <div className="px-4 py-2 bg-[#f0fdf4] text-[#0d9488] rounded-full text-sm font-semibold w-fit shadow-sm border border-[#0d9488]/10">
                📚 Loves fixing things
              </div>
            </div>

            <div className="mt-8 p-4 bg-slate-50/80 rounded-2xl border border-slate-100 flex items-center gap-3 w-fit shadow-sm">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Currently:</span>
              <span className="text-sm font-medium text-slate-700">Make automation builds | Claude 101</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}