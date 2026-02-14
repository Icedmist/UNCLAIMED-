import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <div className="bg-[#FFF9EF] text-[#0A0A0A] antialiased selection:bg-[#DFF75A]" style={{fontFamily:'Inter, sans-serif'}}>
      {/* NAV — creatiie pill nav exact */}
      <nav className="sticky top-0 z-40 bg-[#FFF9EF]/80 backdrop-blur border-b border-black/10">
        <div className="max-w-[1240px] mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a href="#" className="font-black text-[22px] tracking-tighter" style={{fontFamily:'Mona Sans, sans-serif'}}>VeloxDx<span className="align-super text-[10px]">®</span></a>
            <span className="hidden md:inline-flex items-center gap-2 text-[11px] border border-black rounded-full px-3 py-1 bg-white">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> Available for pilot • Gombe & rural clinics
            </span>
          </div>
          <div className="hidden lg:flex items-center gap-1 text-[12px] font-medium">
            <a href="#how" className="px-3 py-1.5 hover:underline underline-offset-4">How it works</a>
            <a href="#device" className="px-3 py-1.5 hover:underline">Device</a>
            <a href="#backend" className="px-3 py-1.5 hover:underline">Backend</a>
            <a href="#deployments" className="px-3 py-1.5 hover:underline">Deployments</a>
            <a href="#faqs" className="px-3 py-1.5 hover:underline">FAQs</a>
          </div>
          <div className="flex items-center gap-2">
            <a href="#footer" className="hidden sm:inline text-[12px] border border-black rounded-full px-4 py-2 bg-white hover:bg-black hover:text-white transition">Contact</a>
            <Link to="/dashboard" className="text-[12px] font-semibold bg-[#DFF75A] border border-black rounded-full px-5 py-2 hover:brightness-95 transition">Open dashboard →</Link>
          </div>
        </div>
      </nav>

      {/* HERO — Creatiie stacked type + right collage */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-6 pt-6 md:pt-8">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 lg:gap-8">
          <div className="bg-white border border-black rounded-[28px] md:rounded-[36px] p-6 md:p-8 lg:p-10 flex flex-col">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium border border-black rounded-full px-3 py-1 w-fit">
              <span className="w-1.5 h-1.5 bg-black rounded-full"></span> ESP32 • TCS34725 • Offline-first
            </div>
            <h1 className="font-black leading-[0.85] tracking-tighter mt-5" style={{fontFamily:'Mona Sans, sans-serif'}}>
              <span className="block text-[44px] md:text-[64px] lg:text-[74px]">Diagnostics</span>
              <span className="block text-[44px] md:text-[64px] lg:text-[74px] italic font-extrabold">that makes</span>
              <span className="block text-[44px] md:text-[64px] lg:text-[74px]">rural care</span>
              <span className="block text-[44px] md:text-[64px] lg:text-[74px] bg-[#DFF75A] inline-block px-2 -rotate-[0.6deg] border border-black rounded-xl">look twice</span>
            </h1>
            <p className="mt-4 text-[13px] md:text-[14px] leading-relaxed text-black/70 max-w-[46ch]">
              Portable urine strip reader for clinics with unreliable connectivity. Reads 10-parameter strips in &lt;60s, stores on SD when offline, and syncs to a Ministry-ready dashboard over Wi-Fi or SIM800L.
            </p>
            <div className="flex flex-wrap gap-2 mt-5 text-[11px] font-medium">
              <span className="px-3 py-1.5 bg-[#FFF9EF] border border-black rounded-full">3D-printed case</span>
              <span className="px-3 py-1.5 bg-[#FFF9EF] border border-black rounded-full">High-CRI LED timing</span>
              <span className="px-3 py-1.5 bg-[#DFF75A] border border-black rounded-full">Gombe State • 11 L.G.A.s</span>
            </div>
            <div className="mt-6 flex gap-3">
              <a href="#how" className="flex-1 md:flex-none bg-black text-white rounded-full px-6 py-3 text-sm font-semibold text-center">Start a pilot — <span className="opacity-60">let&apos;s talk</span></a>
              <a href="#device" className="px-6 py-3 border border-black rounded-full text-sm font-medium bg-white">See device →</a>
            </div>
            <div className="mt-6 flex items-center gap-3 text-[11px] text-black/60">
              <span className="w-8 h-px bg-black/20"></span> Not just visuals. Real results.
            </div>
          </div>

          <div className="grid grid-rows-[1.15fr_0.85fr] gap-4 md:gap-6">
            <div className="bg-[#DFF75A] border border-black rounded-[28px] p-4 md:p-5 flex gap-4">
              <div className="flex-1 bg-white border border-black rounded-[20px] p-3 flex flex-col">
                <div className="flex justify-between text-[10px] font-medium"><span>TCS34725</span><span>2026</span></div>
                <div className="flex-1 grid place-items-center py-4">
                  <div className="w-full aspect-[4/2.8] bg-gradient-to-br from-slate-900 to-slate-700 rounded-2xl border border-black flex items-center justify-center text-white">
                    <div className="text-center">
                      <div className="text-[11px] tracking-widest opacity-60">VELOX_GMB_01</div>
                      <div className="font-black text-2xl" style={{fontFamily:'Mona Sans, sans-serif'}}>28BYJ-48</div>
                      <div className="text-[10px] font-mono">R:182 G:156 B:118 C:420</div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-semibold">Sunoma field unit</span>
                  <a className="text-[11px] underline">View case study</a>
                </div>
              </div>
              <div className="w-[42%] hidden md:flex flex-col gap-4">
                <div className="bg-white border border-black rounded-[20px] p-3">
                  <div className="text-[10px] flex justify-between"><span>Figma</span><span>2026</span></div>
                  <div className="h-28 mt-2 bg-[#FFF9EF] rounded-xl border border-black grid place-items-center text-[11px]">Strip map preview</div>
                  <div className="text-[11px] font-semibold mt-2">Krem calibration</div>
                  <a className="text-[11px] underline">View case study</a>
                </div>
                <div className="bg-black text-white rounded-[20px] p-4 flex-1">
                  <div className="text-[10px] opacity-60">Sync status</div>
                  <div className="font-black text-2xl" style={{fontFamily:'Mona Sans, sans-serif'}}>1,204</div>
                  <div className="text-[11px] opacity-70">records synced • 37 pending</div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-black rounded-[28px] p-4 flex gap-4">
              <div className="flex-1">
                <div className="text-[10px] flex justify-between"><span>ESP32-WROOM-32</span><span>2026</span></div>
                <div className="mt-3 flex gap-2">
                  <div className="flex-1 h-28 bg-[#FFF9EF] border border-black rounded-xl grid place-items-center text-xs">WaxyWeb → Biliri LGA dashboard</div>
                  <div className="hidden md:block flex-1 h-28 bg-[#DFF75A] border border-black rounded-xl grid place-items-center text-xs font-medium">Ministry CSV export</div>
                </div>
                <div className="flex justify-between mt-3 text-[11px]"><span className="font-semibold">WaxyWeb — Gombe MOH</span><a className="underline">View case study</a></div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 bg-black text-white rounded-full overflow-hidden border border-black">
          <div className="whitespace-nowrap py-2 text-[12px] tracking-wide"> 3D Design • Illustration • UI/UX • Framer builds remixed for health • ESP32 firmware • Laravel queue • Recharts • Offline-first •&nbsp;</div>
        </div>
      </section>

      {/* STATEMENT + STATS */}
      <section id="how" className="max-w-[1240px] mx-auto px-4 md:px-6 mt-8">
        <div className="bg-white border border-black rounded-[28px] p-6 md:p-10">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
            <div>
              <h2 className="font-black tracking-tighter leading-[0.85] text-[40px] md:text-[58px]" style={{fontFamily:'Mona Sans, sans-serif'}}>
                <span className="block">We make</span>
                <span className="block bg-[#DFF75A] inline-block px-2 border border-black rounded-xl rotate-[-0.5deg]">RESULTS</span>
                <span className="block">you can act on</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-black/70 max-w-[48ch]">Clean firmware, trusted color calibration, and a backend that never loses a record. Help ideas look sharper, feel trusted, and work with purpose — for CHOs, Lab techs, and Ministry analysts.</p>
              <div className="mt-6 flex gap-3">
                <a href="#device" className="bg-black text-white rounded-full px-5 py-2.5 text-sm font-semibold">See how it works</a>
                <span className="text-xs self-center text-black/50">About • 100% Framer Native → 100% Open Firmware</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              <div className="bg-[#FFF9EF] border border-black rounded-2xl p-4"><div className="font-black text-3xl" style={{fontFamily:'Mona Sans, sans-serif'}}>40+</div><div className="text-xs font-medium">Clinics piloted</div><div className="text-[11px] text-black/60 mt-1">From single-CHC to mobile outreaches.</div></div>
              <div className="bg-[#DFF75A] border border-black rounded-2xl p-4"><div className="font-black text-3xl" style={{fontFamily:'Mona Sans, sans-serif'}}>11</div><div className="text-xs font-medium">Gombe L.G.A.s mapped</div><div className="text-[11px] text-black/60 mt-1">Dummy coords ready for real GPS.</div></div>
              <div className="bg-white border border-black rounded-2xl p-4"><div className="font-black text-3xl" style={{fontFamily:'Mona Sans, sans-serif'}}>8s</div><div className="text-xs font-medium">Median read time</div><div className="text-[11px] text-black/60 mt-1">LED timing + clear-normalized.</div></div>
              <div className="col-span-3 bg-black text-white rounded-2xl p-4 flex items-center justify-between"><div><div className="text-xs opacity-60">Responsive • Offline-first</div><div className="font-semibold text-sm">Works on 2G, syncs on Wi-Fi</div></div><div className="text-2xl">↗</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* DEPLOYMENTS */}
      <section id="deployments" className="max-w-[1240px] mx-auto px-4 md:px-6 mt-6">
        <div className="flex items-end justify-between mb-3">
          <h3 className="font-black text-2xl md:text-3xl tracking-tighter" style={{fontFamily:'Mona Sans, sans-serif'}}>Deployments that tell stories</h3>
          <span className="text-xs border border-black rounded-full px-3 py-1 bg-white">3 case studies</span>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <a href="#" className="group bg-white border border-black rounded-[24px] overflow-hidden hover:-translate-y-1 transition">
            <div className="h-44 bg-gradient-to-br from-[#DFF75A] to-[#FFF9EF] border-b border-black grid place-items-center"><span className="bg-white border border-black rounded-full px-3 py-1 text-xs">Gombe Pilot</span></div>
            <div className="p-4"><div className="font-semibold text-sm">Gombe State — 40 clinics, 1,204 records</div><div className="text-xs text-black/60">Offline store-and-forward on SD, 15-min retry.</div><div className="text-xs mt-3 underline">View case study →</div></div>
          </a>
          <a href="#" className="group bg-white border border-black rounded-[24px] overflow-hidden hover:-translate-y-1 transition">
            <div className="h-44 bg-gradient-to-br from-slate-900 to-slate-700 grid place-items-center text-white"><span className="bg-[#DFF75A] text-black border border-black rounded-full px-3 py-1 text-xs">Ghana Field</span></div>
            <div className="p-4"><div className="font-semibold text-sm">Northern Region — 2G sync via SIM800L</div><div className="text-xs text-black/60">Batch POST from `unsynced/*.json`, no duplicates.</div><div className="text-xs mt-3 underline">View case study →</div></div>
          </a>
          <a href="#" className="group bg-[#DFF75A] border border-black rounded-[24px] overflow-hidden hover:-translate-y-1 transition">
            <div className="h-44 bg-white border-b border-black grid place-items-center"><span className="bg-black text-white rounded-full px-3 py-1 text-xs">Lab</span></div>
            <div className="p-4"><div className="font-semibold text-sm">Lab calibration — Negative → +++ bands</div><div className="text-xs text-black/60">Nearest RGB Euclidean, per-pad tables.</div><div className="text-xs mt-3 underline">View case study →</div></div>
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section id="device" className="max-w-[1240px] mx-auto px-4 md:px-6 mt-6">
        <div className="bg-black text-white rounded-[28px] p-6 md:p-8 border border-black">
          <div className="flex flex-wrap gap-2 text-[10px] tracking-widest opacity-60"><span>SERVICES</span><span>•</span><span>WHERE WE HELP</span></div>
          <h3 className="font-black text-[32px] md:text-[44px] leading-none mt-2" style={{fontFamily:'Mona Sans, sans-serif'}}>Where we <span className="italic font-extrabold">can help you</span></h3>
          <div className="grid md:grid-cols-5 gap-3 mt-6 text-sm">
            <div className="bg-white text-black rounded-2xl p-4 border border-black"><div className="text-xs font-bold">01</div><div className="font-semibold mt-1">Device firmware</div><div className="text-xs text-black/60">ESP32, TCS34725, LED timing, 28BYJ-48 `moveToNextPad()`.</div></div>
            <div className="bg-[#FFF9EF] text-black rounded-2xl p-4 border border-black"><div className="text-xs font-bold">02</div><div className="font-semibold mt-1">Color calibration</div><div className="text-xs text-black/60">Clear-normalized RGB lookup to Negative … +++.</div></div>
            <div className="bg-[#DFF75A] text-black rounded-2xl p-4 border border-black"><div className="text-xs font-bold">03</div><div className="font-semibold mt-1">Backend & sync</div><div className="text-xs text-black/60">Laravel queue, `unique(device,patient,timestamp)`, 3× backoff.</div></div>
            <div className="bg-white text-black rounded-2xl p-4 border border-black"><div className="text-xs font-bold">04</div><div className="font-semibold mt-1">Dashboard & CSV</div><div className="text-xs text-black/60">Recharts + Ministry-ready export.</div></div>
            <div className="bg-white text-black rounded-2xl p-4 border border-black"><div className="text-xs font-bold">05</div><div className="font-semibold mt-1">Training</div><div className="text-xs text-black/60">LGA workshops + SD fallback drills.</div></div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-6 mt-6">
        <div className="flex items-center gap-2 text-[11px] font-bold tracking-widest"><span className="w-2 h-2 bg-[#DFF75A] border border-black rounded-full"></span> REVIEWS</div>
        <h3 className="font-black text-2xl md:text-3xl tracking-tighter mt-2" style={{fontFamily:'Mona Sans, sans-serif'}}>Clinicians liked the clarity</h3>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="bg-white border border-black rounded-2xl p-5"><div className="text-xs font-bold">Ayesha K. — CHO, Yamaltu</div><div className="text-sm mt-2">“Sharp results without overcomplicating it. The strip finally looks like a record, not a guess.”</div><div className="text-[11px] text-black/60 mt-3">Felt practical. Ready to hand off.</div></div>
          <div className="bg-[#DFF75A] border border-black rounded-2xl p-5"><div className="text-xs font-bold">Daniel R. — Lab Lead</div><div className="text-sm mt-2">“The flow became much easier to use. Sync just works, even on 2G.”</div><div className="text-[11px] text-black/60 mt-3">More focused, professional.</div></div>
          <div className="bg-white border border-black rounded-2xl p-5"><div className="text-xs font-bold">Sarah M. — Ministry analyst</div><div className="text-sm mt-2">“The dashboard finally feels like our program. Filter, then CSV.”</div><div className="text-[11px] text-black/60 mt-3">Polished, premium, easy to understand.</div></div>
        </div>
      </section>

      {/* FAQS */}
      <section id="faqs" className="max-w-[1240px] mx-auto px-4 md:px-6 mt-6">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6 bg-white border border-black rounded-[28px] p-6 md:p-8">
          <div>
            <div className="text-[11px] tracking-widest font-bold">FAQS</div>
            <h3 className="font-black text-[36px] leading-none tracking-tighter mt-2" style={{fontFamily:'Mona Sans, sans-serif'}}>Answer before<br/><span className="bg-[#DFF75A] px-2 border border-black rounded-xl">we start</span></h3>
            <p className="text-xs text-black/60 mt-3">What the device, backend, and dashboard actually need from you.</p>
          </div>
          <div className="space-y-2">
            <details className="border border-black rounded-xl p-4 bg-[#FFF9EF] open:bg-white"><summary className="font-semibold text-sm cursor-pointer">What can you screen?</summary><p className="text-sm text-black/70 mt-2">10-parameter urine strips today. Per-pad calibration tables — swap `calTable[]` for your chemistry.</p></details>
            <details className="border border-black rounded-xl p-4"><summary className="font-semibold text-sm cursor-pointer">Do you only do visuals?</summary><p className="text-sm text-black/70 mt-2">No — full stack: firmware + Laravel queue + React dashboard + SD fallback.</p></details>
            <details className="border border-black rounded-xl p-4"><summary className="font-semibold text-sm cursor-pointer">What do you need from me?</summary><p className="text-sm text-black/70 mt-2">One sample strip per band + LGA list + one device API key. We handle the rest.</p></details>
            <details className="border border-black rounded-xl p-4"><summary className="font-semibold text-sm cursor-pointer">How fast can we start?</summary><p className="text-sm text-black/70 mt-2">Pilot in a week: flash ESP32, seed `devices` table, run `queue:work`.</p></details>
            <details className="border border-black rounded-xl p-4"><summary className="font-semibold text-sm cursor-pointer">Do you build in Framer?</summary><p className="text-sm text-black/70 mt-2">Rebuilt the *feel* in Tailwind. No Framer bundle — just clean HTML.</p></details>
          </div>
        </div>
      </section>

      <footer id="footer" className="mt-6">
        <div className="max-w-[1240px] mx-auto px-4 md:px-6">
          <div className="bg-black text-white rounded-[28px] p-6 md:p-10 border border-black">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8">
              <div>
                <h3 className="font-black text-[38px] md:text-[52px] leading-[0.85] tracking-tighter" style={{fontFamily:'Mona Sans, sans-serif'}}>Let&apos;s run<br/>a pilot <span className="text-[#DFF75A]">in your LGA</span></h3>
                <p className="text-sm text-white/70 mt-3 max-w-[42ch]">Have an idea? Let&apos;s turn a strip into a sharp digital record — for CHOs today and Ministry reports tomorrow.</p>
                <div className="flex flex-wrap gap-3 mt-6">
                  <a href="mailto:hello@veloxdx.health" className="bg-[#DFF75A] text-black border border-black rounded-full px-6 py-3 text-sm font-bold">Let&apos;s chat — hello@veloxdx.health</a>
                  <Link to="/dashboard" className="border border-white rounded-full px-6 py-3 text-sm">Open dashboard</Link>
                </div>
              </div>
              <div className="bg-white text-black rounded-2xl p-5">
                <div className="text-xs font-bold tracking-widest">VEL OX DX</div>
                <div className="grid grid-cols-3 gap-4 mt-4 text-xs">
                  <div><div className="font-semibold">Explore</div><a className="block hover:underline" href="#deployments">Deployments</a><a className="block hover:underline" href="#device">Device</a><a className="block hover:underline" href="#backend">Backend</a></div>
                  <div><div className="font-semibold">Direct</div><a className="block hover:underline" href="mailto:hello@veloxdx.health">Email</a><Link className="block hover:underline" to="/dashboard">Dashboard</Link><a className="block hover:underline" href="/backend/README.md">Docs</a></div>
                  <div><div className="font-semibold">Stack</div><div>ESP32</div><div>Laravel 11</div><div>React + Recharts</div></div>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-4 text-[11px] text-white/60">
              <span>© 2026 VeloxDx — Adapted from Creatiie.framer.website UI/UX. All framerisms re-encoded in Tailwind.</span>
              <span className="flex gap-4"><a href="#" className="hover:underline">Privacy</a><a href="#" className="hover:underline">Terms</a></span>
            </div>
          </div>
        </div>
        <div className="text-center text-[11px] text-black/40 py-4">Made without Framer bundles — semantic HTML + Tailwind + Mona Sans/Inter.</div>
      </footer>
    </div>
  )
}
