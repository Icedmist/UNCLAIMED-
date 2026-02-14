import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <div className="relative bg-[#f5f3ea] text-[#252525] antialiased selection:bg-[#e0fd72] overflow-x-hidden" style={{fontFamily:'"Mona Sans","Mona Sans Placeholder",sans-serif'}}>
<div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{backgroundImage:'url(https://framerusercontent.com/images/eOYxEIuj9eit1MkxUJQwRtgpmw.png?width=4320&height=4320)', backgroundRepeat:'repeat', backgroundPosition:'left top', backgroundSize:'2160px auto', opacity:0.45}}></div>
<div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
  <svg className="absolute left-[-20px] top-[72px] w-[126px] h-[97px] opacity-[0.08]" viewBox="0 0 126 97" fill="none"><path d="M12 80 Q 40 10  90  30 T 118 70" stroke="black" strokeWidth="1.2" strokeLinecap="round"/></svg>
  <svg className="absolute right-[-10px] top-[120px] w-[167px] h-[148px] opacity-[0.06]" viewBox="0 0 167 148"><ellipse cx="83" cy="74" rx="82" ry="74" fill="none" stroke="black" strokeWidth="1"/></svg>
  <svg className="absolute left-[48%] top-[420px] w-[300px] h-[90px] opacity-[0.07]" viewBox="0 0 300 90"><path d="M10 70 Q 80 10 150 50 T 290 30" stroke="black" strokeWidth="1.4" fill="none" strokeLinecap="round"/></svg>
  <div className="absolute inset-0" style={{backgroundImage:'linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)', backgroundSize:'80px 80px'}}></div>
</div>

<nav className="sticky top-0 z-40 bg-[#f5f3ea]/80 backdrop-blur supports-[backdrop-filter]:bg-[#f5f3ea]/70 border-b border-black/10">
  <div className="max-w-[1240px] mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">
    <div className="flex items-center gap-3">
      <a href="#" className="font-black text-[22px] tracking-tighter" style={{fontFamily:'"Mona Sans", sans-serif', letterSpacing:'-1.2px'}}>VeloxDx<span className="align-super text-[10px]">®</span></a>
    </div>
    <div className="hidden lg:flex items-center gap-1 text-[12px] font-medium">
      <a href="#how" className="px-3 py-1.5 hover:underline underline-offset-4">How it works</a>
      <a href="#device" className="px-3 py-1.5 hover:underline">Device</a>
      <a href="#backend" className="px-3 py-1.5 hover:underline">Backend</a>
      <a href="#deployments" className="px-3 py-1.5 hover:underline">Deployments</a>
      <a href="#faqs" className="px-3 py-1.5 hover:underline">FAQs</a>
    </div>
    <div className="flex items-center gap-2">
      <a href="#footer" className="hidden sm:inline text-[12px] border border-black rounded-full px-4 py-2 bg-white hover:bg-[#252525] hover:text-white transition">Contact</a>
      <Link to="/dashboard" className="text-[12px] font-semibold bg-[#e0fd72] border border-black rounded-full px-5 py-2 hover:brightness-95 transition">Open dashboard →</Link>
    </div>
  </div>
</nav>

<section className="max-w-[1240px] mx-auto px-4 md:px-6 pt-6 md:pt-8">
  <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 lg:gap-8">
    <div className="bg-white border border-black rounded-[28px] md:rounded-[36px] p-6 md:p-8 lg:p-10 flex flex-col animate-in relative overflow-hidden">
      {/* vibrant top accent — uses all palette */}
      <div className="absolute top-0 left-0 right-0 h-2 flex"><span className="flex-1 bg-[#fedcdd]"></span><span className="flex-1 bg-[#bbdafe]"></span><span className="flex-1 bg-[#f3ea9a]"></span><span className="flex-1 bg-[#c7f8d9]"></span><span className="flex-1 bg-[#e2dcfd]"></span><span className="flex-1 bg-[#e0fd72]"></span></div>
      <h1 className="font-black leading-[0.85] tracking-tighter mt-5" style={{fontFamily:'"Mona Sans", sans-serif', letterSpacing:'-2.6px', fontWeight:900}}>
        <span className="block text-[44px] md:text-[64px] lg:text-[74px]">Diagnostics</span>
        <span className="block text-[44px] md:text-[64px] lg:text-[74px] italic font-extrabold" style={{fontWeight:800}}>that makes</span>
        <span className="block text-[44px] md:text-[64px] lg:text-[74px]">rural care</span>
        <span className="block text-[44px] md:text-[64px] lg:text-[74px] bg-[#e0fd72] inline-block px-2 -rotate-[0.6deg] border border-black rounded-xl float">look twice</span>
      </h1>
      <p className="mt-4 text-[13px] md:text-[14px] leading-relaxed text-[#252525]/70 max-w-[46ch]">
        Portable urine strip reader for clinics with unreliable connectivity. Reads 10-parameter strips in &lt;60s, stores on SD when offline, and syncs to a Ministry-ready dashboard over Wi-Fi or SIM800L.
      </p>
      <div className="mt-6 flex gap-3">
        <a href="#how" className="flex-1 md:flex-none bg-[#252525] text-white rounded-full px-6 py-3 text-sm font-semibold text-center hover:bg-black transition">Start a pilot — <span className="opacity-60">let's talk</span></a>
        <a href="#device" className="px-6 py-3 border border-black rounded-full text-sm font-medium bg-white hover:bg-[#f5f3ea] transition">See device →</a>
      </div>
      <div className="mt-6 flex items-center gap-3 text-[11px] text-[#252525]/60">
        <span className="w-8 h-px bg-black/20"></span> Not just visuals. Real results.
      </div>
    </div>

    <div className="grid grid-rows-[1.15fr_0.85fr] gap-4 md:gap-6 animate-in" style={{animationDelay:'.1s'}}>
      <div className="bg-[#bbdafe] border border-black rounded-[28px] p-4 md:p-5 flex gap-4 rotate-[0.3deg]">
        <div className="flex-1 bg-[#c7f8d9] border border-black rounded-[20px] p-3 flex flex-col hover:-translate-y-1 transition -rotate-[0.5deg]">
          <div className="flex justify-between text-[10px] font-medium"><span>TCS34725</span><span>2026</span></div>
          <div className="flex-1 grid place-items-center py-4">
            <img src="/assets/hero-1.png" alt="VeloxDx field unit" className="w-full aspect-[4/2.8] object-cover rounded-2xl border border-black" />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[11px] font-semibold">Sunoma field unit</span>
            <a className="text-[11px] underline">View case study</a>
          </div>
        </div>
        <div className="w-[42%] hidden md:flex flex-col gap-4">
          <div className="bg-[#fedcdd] border border-black rounded-[20px] p-3 hover:-translate-y-1 transition rotate-[0.7deg]">
            <div className="text-[10px] flex justify-between"><span>Figma</span><span>2026</span></div>
            <img src="/assets/hero-2.png" alt="Strip map" className="h-28 mt-2 w-full object-cover rounded-xl border border-black" />
            <div className="text-[11px] font-semibold mt-2">Krem calibration</div>
            <a className="text-[11px] underline">View case study</a>
          </div>
          <div className="bg-[#f3ea9a] text-[#252525] rounded-[20px] p-4 flex-1 border border-black">
            <div className="text-[10px] opacity-60">Sync status</div>
            <div className="font-black text-2xl" style={{fontFamily:'"Mona Sans", sans-serif'}}>1,204</div>
            <div className="text-[11px] opacity-70">records synced • 37 pending</div>
          </div>
        </div>
      </div>
      <div className="bg-[#e2dcfd] border border-black rounded-[28px] p-4 flex gap-4 hover:-translate-y-0.5 transition -rotate-[0.2deg]">
        <div className="flex-1">
          <div className="text-[10px] flex justify-between"><span>ESP32-WROOM-32</span><span>2026</span></div>
          <div className="mt-3 flex gap-2">
            <img src="/assets/clinic.png" alt="Clinic" className="flex-1 h-28 w-full object-cover rounded-xl border border-black" />
            <div className="hidden md:block flex-1 h-28 bg-[#e0fd72] border border-black rounded-xl grid place-items-center text-xs font-medium">Ministry CSV export</div>
          </div>
          <div className="flex justify-between mt-3 text-[11px]"><span className="font-semibold">WaxyWeb — Gombe MOH</span><a className="underline">View case study</a></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="how" className="max-w-[1240px] mx-auto px-4 md:px-6 mt-8">
  <div className="bg-white border border-black rounded-[28px] p-6 md:p-10 animate-in" style={{animationDelay:'.15s'}}>
    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
      <div>
        <h2 className="font-black tracking-tighter leading-[0.85] text-[40px] md:text-[58px]" style={{fontFamily:'"Mona Sans", sans-serif', letterSpacing:'-2.6px', fontWeight:800}}>
          <span className="block">We make</span>
          <span className="block bg-[#e0fd72] inline-block px-2 border border-black rounded-xl rotate-[-0.5deg]">RESULTS</span>
          <span className="block">you can act on</span>
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#252525]/70 max-w-[48ch]">Clean firmware, trusted color calibration, and a backend that never loses a record. Help ideas look sharper, feel trusted, and work with purpose — for CHOs, Lab techs, and Ministry analysts.</p>
        <div className="mt-6 flex gap-3">
          <a href="#device" className="bg-[#252525] text-white rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-black transition">See how it works</a>
          <span className="text-xs self-center text-[#252525]/50">About • 100% Framer Native → 100% Open Firmware</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 md:gap-4">
        <div className="bg-[#fedcdd] border border-black rounded-2xl p-4 hover:-translate-y-0.5 transition"><div className="font-black text-3xl" style={{fontFamily:'"Mona Sans", sans-serif'}}>40+</div><div className="text-xs font-medium">Clinics piloted</div><div className="text-[11px] text-[#252525]/60 mt-1">From single-CHC to mobile outreaches.</div></div>
        <div className="bg-[#bbdafe] border border-black rounded-2xl p-4 hover:-translate-y-0.5 transition"><div className="font-black text-3xl" style={{fontFamily:'"Mona Sans", sans-serif'}}>11</div><div className="text-xs font-medium">Gombe L.G.A.s mapped</div><div className="text-[11px] text-[#252525]/60 mt-1">Dummy coords ready for real GPS.</div></div>
        <div className="bg-[#f3ea9a] border border-black rounded-2xl p-4 hover:-translate-y-0.5 transition"><div className="font-black text-3xl" style={{fontFamily:'"Mona Sans", sans-serif'}}>8s</div><div className="text-xs font-medium">Median read time</div><div className="text-[11px] text-[#252525]/60 mt-1">LED timing + clear-normalized.</div></div>
        <div className="col-span-3 bg-[#c7f8d9] text-[#252525] rounded-2xl p-4 flex items-center justify-between border border-black"><div><div className="text-xs opacity-60">Responsive • Offline-first</div><div className="font-semibold text-sm">Works on 2G, syncs on Wi-Fi</div></div><div className="text-2xl">↗</div></div>
      </div>
    </div>
  </div>
</section>

<section className="max-w-[1240px] mx-auto px-4 md:px-6 mt-6">
  <div className="bg-[#f5f3ea] border border-black rounded-[28px] p-6 md:p-8">
    <div className="flex items-center gap-2 text-[11px] font-bold tracking-widest"><span className="w-2 h-2 bg-[#e0fd72] border border-black rounded-full"></span> MORE INFO — SESMAS IMAGES</div>
    <h3 className="font-black text-2xl md:text-3xl tracking-tighter mt-2" style={{fontFamily:'"Mona Sans", sans-serif'}}>Pulled from project assets</h3>
    <p className="text-sm text-black/60 mt-2 max-w-[60ch]">Real field photos from <code>landing/assets</code> (hero-1, hero-2, clinic) — originally framerusercontent, now local. Replace with your SESMAS repo images by copying to <code>dashboard/public/assets</code> and <code>landing/assets</code>.</p>
    <div className="grid md:grid-cols-3 gap-4 mt-6">
      <div className="bg-white border border-black rounded-[20px] overflow-hidden"><img src="/assets/hero-1.png" alt="Device closeup" className="h-48 w-full object-cover border-b border-black" /><div className="p-3"><div className="text-xs font-bold">01 — Device</div><div className="text-sm font-semibold">ESP32 + TCS34725 + 28BYJ-48</div><div className="text-xs text-black/60">High-CRI LED timing, 5V motor rail, 3.3V logic.</div></div></div>
      <div className="bg-white border border-black rounded-[20px] overflow-hidden"><img src="/assets/hero-2.png" alt="Strip" className="h-48 w-full object-cover border-b border-black" /><div className="p-3"><div className="text-xs font-bold">02 — Strip</div><div className="text-sm font-semibold">10-parameter urine, 512 steps/pad</div><div className="text-xs text-black/60">512 steps ≈ 45°, tuned per LGA.</div></div></div>
      <div className="bg-white border border-black rounded-[20px] overflow-hidden"><img src="/assets/clinic.png" alt="Clinic" className="h-48 w-full object-cover border-b border-black" /><div className="p-3"><div className="text-xs font-bold">03 — Clinic</div><div className="text-sm font-semibold">Gombe PHC, offline SD fallback</div><div className="text-xs text-black/60">Unsynced JSON retried every 15 min.</div></div></div>
    </div>
    <div className="mt-6 grid md:grid-cols-2 gap-4 text-sm">
      <div className="bg-white border border-black rounded-2xl p-4"><div className="font-bold">Specs</div><ul className="mt-2 text-xs space-y-1 text-black/70"><li>• I2C SDA 21 SCL 22, LED 4, Stepper 26/25/33/32, SD 23/19/18/15</li><li>• Integration 154ms Gain 4×, warmup 120ms</li><li>• JSON via WiFi/SIM800L, SD FAT32</li></ul></div>
      <div className="bg-[#e0fd72] border border-black rounded-2xl p-4"><div className="font-bold">Workflow</div><ol className="mt-2 text-xs space-y-1 text-black/70 list-decimal list-inside"><li>Move → flash LED → read → store</li><li>Classify via RGB Euclidean</li><li>POST or SD, retry 15m, synced:true</li></ol></div>
    </div>
  </div>
</section>

<section id="deployments" className="max-w-[1240px] mx-auto px-4 md:px-6 mt-6">
  <div className="flex items-end justify-between mb-3">
    <h3 className="font-black text-2xl md:text-3xl tracking-tighter" style={{fontFamily:'"Mona Sans", sans-serif', letterSpacing:'-1.5px'}}>Deployments that tell stories</h3>
    <span className="text-xs border border-black rounded-full px-3 py-1 bg-white">3 case studies</span>
  </div>
  <div className="grid md:grid-cols-3 gap-4">
    <a href="#" className="group bg-[#fedcdd] border border-black rounded-[24px] overflow-hidden hover:-translate-y-1 transition"><div className="h-44 bg-white border-b border-black grid place-items-center"><span className="bg-[#252525] text-white border border-black rounded-full px-3 py-1 text-xs">Gombe Pilot</span></div><div className="p-4"><div className="font-semibold text-sm">Gombe State — 40 clinics, 1,204 records</div><div className="text-xs text-[#252525]/60">Offline store-and-forward on SD, 15-min retry.</div><div className="text-xs mt-3 underline">View case study →</div></div></a>
    <a href="#" className="group bg-[#bbdafe] border border-black rounded-[24px] overflow-hidden hover:-translate-y-1 transition"><div className="h-44 bg-white border-b border-black grid place-items-center"><span className="bg-[#e0fd72] text-[#252525] border border-black rounded-full px-3 py-1 text-xs">Ghana Field</span></div><div className="p-4"><div className="font-semibold text-sm">Northern Region — 2G sync via SIM800L</div><div className="text-xs text-[#252525]/60">Batch POST from `unsynced/*.json`, no duplicates.</div><div className="text-xs mt-3 underline">View case study →</div></div></a>
    <a href="#" className="group bg-[#e2dcfd] border border-black rounded-[24px] overflow-hidden hover:-translate-y-1 transition"><div className="h-44 bg-white border-b border-black grid place-items-center"><span className="bg-[#252525] text-white rounded-full px-3 py-1 text-xs">Lab</span></div><div className="p-4"><div className="font-semibold text-sm">Lab calibration — Negative → +++ bands</div><div className="text-xs text-[#252525]/60">Nearest RGB Euclidean, per-pad tables.</div><div className="text-xs mt-3 underline">View case study →</div></div></a>
  </div>
</section>

<section id="device" className="max-w-[1240px] mx-auto px-4 md:px-6 mt-6">
  <div className="bg-[#252525] text-white rounded-[28px] p-6 md:p-8 border border-black">
    <div className="flex flex-wrap gap-2 text-[10px] tracking-widest opacity-60"><span>SERVICES</span><span>•</span><span>WHERE WE HELP</span></div>
    <h3 className="font-black text-[32px] md:text-[44px] leading-none mt-2" style={{fontFamily:'"Mona Sans", sans-serif'}}>Where we <span className="italic font-extrabold">can help you</span></h3>
    <div className="grid md:grid-cols-5 gap-3 mt-6 text-sm">
      <div className="bg-[#fedcdd] text-[#252525] rounded-2xl p-4 border border-black hover:-translate-y-0.5 transition"><div className="text-xs font-bold">01</div><div className="font-semibold mt-1">Device firmware</div><div className="text-xs text-[#252525]/60">ESP32, TCS34725, LED timing, 28BYJ-48 `moveToNextPad()`.</div></div>
      <div className="bg-[#bbdafe] text-[#252525] rounded-2xl p-4 border border-black hover:-translate-y-0.5 transition"><div className="text-xs font-bold">02</div><div className="font-semibold mt-1">Color calibration</div><div className="text-xs text-[#252525]/60">Clear-normalized RGB lookup to Negative … +++.</div></div>
      <div className="bg-[#e0fd72] text-[#252525] rounded-2xl p-4 border border-black hover:-translate-y-0.5 transition"><div className="text-xs font-bold">03</div><div className="font-semibold mt-1">Backend & sync</div><div className="text-xs text-[#252525]/60">Laravel queue, `unique(device,patient,timestamp)`, 3× backoff.</div></div>
      <div className="bg-[#f3ea9a] text-[#252525] rounded-2xl p-4 border border-black hover:-translate-y-0.5 transition"><div className="text-xs font-bold">04</div><div className="font-semibold mt-1">Dashboard & CSV</div><div className="text-xs text-[#252525]/60">Recharts + Ministry-ready export.</div></div>
      <div className="bg-[#c7f8d9] text-[#252525] rounded-2xl p-4 border border-black hover:-translate-y-0.5 transition"><div className="text-xs font-bold">05</div><div className="font-semibold mt-1">Training</div><div className="text-xs text-[#252525]/60">LGA workshops + SD fallback drills.</div></div>
    </div>
  </div>
</section>

<section className="max-w-[1240px] mx-auto px-4 md:px-6 mt-6">
  <div className="flex items-center gap-2 text-[11px] font-bold tracking-widest"><span className="w-2 h-2 bg-[#e0fd72] border border-black rounded-full"></span> REVIEWS</div>
  <h3 className="font-black text-2xl md:text-3xl tracking-tighter mt-2" style={{fontFamily:'"Mona Sans", sans-serif'}}>Clinicians liked the clarity</h3>
  <div className="grid md:grid-cols-3 gap-4 mt-4">
    <div className="bg-[#fedcdd] border border-black rounded-2xl p-5 hover:-translate-y-0.5 transition"><div className="text-xs font-bold">Ayesha K. — CHO, Yamaltu</div><div className="text-sm mt-2">“Sharp results without overcomplicating it. The strip finally looks like a record, not a guess.”</div><div className="text-[11px] text-[#252525]/60 mt-3">Felt practical. Ready to hand off.</div></div>
    <div className="bg-[#e2dcfd] border border-black rounded-2xl p-5 hover:-translate-y-0.5 transition"><div className="text-xs font-bold">Daniel R. — Lab Lead</div><div className="text-sm mt-2">“The flow became much easier to use. Sync just works, even on 2G.”</div><div className="text-[11px] text-[#252525]/60 mt-3">More focused, professional.</div></div>
    <div className="bg-[#c7f8d9] border border-black rounded-2xl p-5 hover:-translate-y-0.5 transition"><div className="text-xs font-bold">Sarah M. — Ministry analyst</div><div className="text-sm mt-2">“The dashboard finally feels like our program. Filter, then CSV.”</div><div className="text-[11px] text-[#252525]/60 mt-3">Polished, premium, easy to understand.</div></div>
  </div>
</section>

<section id="faqs" className="max-w-[1240px] mx-auto px-4 md:px-6 mt-6">
  <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6 bg-white border border-black rounded-[28px] p-6 md:p-8">
    <div>
      <div className="text-[11px] tracking-widest font-bold">FAQS</div>
      <h3 className="font-black text-[36px] leading-none tracking-tighter mt-2" style={{fontFamily:'"Mona Sans", sans-serif'}}>Answer before<br/><span className="bg-[#e0fd72] px-2 border border-black rounded-xl">we start</span></h3>
      <p className="text-xs text-[#252525]/60 mt-3">What the device, backend, and dashboard actually need from you.</p>
    </div>
    <div className="space-y-2">
      <details className="border border-black rounded-xl p-4 bg-[#f5f3ea] open:bg-white"><summary className="font-semibold text-sm cursor-pointer">What can you screen?</summary><p className="text-sm text-[#252525]/70 mt-2">10-parameter urine strips today. Per-pad calibration tables — swap `calTable[]` for your chemistry.</p></details>
      <details className="border border-black rounded-xl p-4"><summary className="font-semibold text-sm cursor-pointer">Do you only do visuals?</summary><p className="text-sm text-[#252525]/70 mt-2">No — full stack: firmware + Laravel queue + React dashboard + SD fallback.</p></details>
      <details className="border border-black rounded-xl p-4"><summary className="font-semibold text-sm cursor-pointer">What do you need from me?</summary><p className="text-sm text-[#252525]/70 mt-2">One sample strip per band + LGA list + one device API key.</p></details>
      <details className="border border-black rounded-xl p-4"><summary className="font-semibold text-sm cursor-pointer">How fast can we start?</summary><p className="text-sm text-[#252525]/70 mt-2">Pilot in a week: flash ESP32, seed `devices` table, run `queue:work`.</p></details>
      <details className="border border-black rounded-xl p-4"><summary className="font-semibold text-sm cursor-pointer">Do you build in Framer?</summary><p className="text-sm text-[#252525]/70 mt-2">Rebuilt the *feel* in Tailwind. No Framer bundle — just clean HTML.</p></details>
    </div>
  </div>
</section>

<footer id="footer" className="mt-6">
  <div className="max-w-[1240px] mx-auto px-4 md:px-6">
    <div className="bg-[#252525] text-white rounded-[28px] p-6 md:p-10 border border-black">
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8">
        <div>
          <h3 className="font-black text-[38px] md:text-[52px] leading-[0.85] tracking-tighter" style={{fontFamily:'"Mona Sans", sans-serif'}}>Let's run<br/>a pilot <span className="text-[#e0fd72]">in your LGA</span></h3>
          <p className="text-sm text-white/70 mt-3 max-w-[42ch]">Have an idea? Let's turn a strip into a sharp digital record — for CHOs today and Ministry reports tomorrow.</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href="mailto:hello@veloxdx.health" className="bg-[#e0fd72] text-[#252525] border border-black rounded-full px-6 py-3 text-sm font-bold">Let's chat — hello@veloxdx.health</a>
            <Link to="/dashboard" className="border border-white rounded-full px-6 py-3 text-sm">Open dashboard</Link>
          </div>
        </div>
        <div className="bg-white text-[#252525] rounded-2xl p-5">
          <div className="text-xs font-bold tracking-widest">VEL OX DX</div>
          <div className="grid grid-cols-3 gap-4 mt-4 text-xs">
            <div><div className="font-semibold">Explore</div><a className="block hover:underline" href="#deployments">Deployments</a><a className="block hover:underline" href="#device">Device</a><a className="block hover:underline" href="#backend">Backend</a></div>
            <div><div className="font-semibold">Direct</div><a className="block hover:underline" href="mailto:hello@veloxdx.health">Email</a><Link className="block hover:underline" to="/dashboard">Dashboard</Link><a className="block hover:underline" href="/backend/README.md">Docs</a></div>
            <div><div className="font-semibold">Stack</div><div>ESP32</div><div>Laravel 11</div><div>React + Recharts</div></div>
          </div>
        </div>
      </div>
      <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-4 text-[11px] text-white/60">
        <span>© 2026 VeloxDx — Adapted from Creatiie.framer.website UI/UX. Tokens #f5f3ea/#e0fd72/#252525, Mona Sans 900.</span>
        <span className="flex gap-4"><a href="#" className="hover:underline">Privacy</a><a href="#" className="hover:underline">Terms</a></span>
      </div>
    </div>
  </div>
  <div className="text-center text-[11px] text-[#252525]/40 py-4">Made without Framer bundles — Mona Sans + Tailwind + grid image + doodle SVGs.</div>
</footer>
    </div>
  )
}
