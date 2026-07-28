import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedCounter from '../components/AnimatedCounter'
import TiltCard from '../components/TiltCard'
import StripScanner from '../components/StripScanner'
import LiveTelemetryTicker from '../components/LiveTelemetryTicker'
import GombeRadarMap from '../components/GombeRadarMap'
import AnimatedFAQ from '../components/AnimatedFAQ'

export default function Landing(){
  // Universe-level continuous switching of the hero color component
  const HERO_WORDS = [
    { text: "Portable", rotate: -1.2, defaultColor: "#bbdafe" },
    { text: "diagnostics", rotate: 0.9, defaultColor: "#fedcdd" },
    { text: "for every", rotate: -0.7, defaultColor: "#c7f8d9" },
    { text: "clinic", rotate: 1.4, defaultColor: "#e0fd72" },
  ]

  const STRIP_COLORS = [
    { bg: "#fedcdd", glow: "rgba(254, 220, 221, 0.7)", name: "Rose" },
    { bg: "#bbdafe", glow: "rgba(187, 218, 254, 0.7)", name: "Sky" },
    { bg: "#f3ea9a", glow: "rgba(243, 234, 154, 0.7)", name: "Amber" },
    { bg: "#c7f8d9", glow: "rgba(199, 248, 217, 0.7)", name: "Mint" },
    { bg: "#e2dcfd", glow: "rgba(226, 220, 253, 0.7)", name: "Violet" },
    { bg: "#e0fd72", glow: "rgba(224, 253, 114, 0.8)", name: "Lime" },
  ]

  const [activeWordIdx, setActiveWordIdx] = useState(3) // start on 'clinic'
  const [activeColorIdx, setActiveColorIdx] = useState(5) // start on '#e0fd72'
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setActiveWordIdx((prev) => (prev + 1) % HERO_WORDS.length)
      setActiveColorIdx((prev) => (prev + 1) % STRIP_COLORS.length)
    }, 2200)
    return () => clearInterval(timer)
  }, [isPaused, HERO_WORDS.length, STRIP_COLORS.length])
  return (
    <div className="relative bg-[#f5f3ea] text-[#252525] antialiased selection:bg-[#e0fd72] overflow-x-hidden" style={{fontFamily:'"Mona Sans","Mona Sans Placeholder",sans-serif'}}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0" style={{backgroundImage:'linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)', backgroundSize:'80px 80px'}}></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage:'radial-gradient(circle at 1px 1px, #252525 1px, transparent 0)', backgroundSize:'24px 24px'}}></div>
      </div>

      <nav className="sticky top-0 z-40 bg-[#f5f3ea]/90 backdrop-blur border-b border-black/10">
        <div className="max-w-[1360px] mx-auto px-6 md:px-8 py-4 flex items-center justify-between gap-6">
          <Link to="/" className="font-black text-[24px] tracking-tighter" style={{fontFamily:'"Mona Sans", sans-serif', letterSpacing:'-1.4px'}}>VeloxDx<span className="align-super text-[10px]">®</span></Link>
          <div className="hidden lg:flex items-center gap-2 text-[13px] font-semibold">
            <a href="#how" className="px-4 py-2 hover:bg-white border border-transparent hover:border-black rounded-full transition">How it works</a>
            <a href="#specs" className="px-4 py-2 hover:bg-white border border-transparent hover:border-black rounded-full transition">Specifications</a>
            <a href="#deployments" className="px-4 py-2 hover:bg-white border border-transparent hover:border-black rounded-full transition">Deployments</a>
            <a href="#faqs" className="px-4 py-2 hover:bg-white border border-transparent hover:border-black rounded-full transition">FAQs</a>
          </div>
          <div className="flex items-center gap-3">
            <a href="#footer" className="hidden sm:inline text-[13px] border border-black rounded-full px-6 py-2.5 bg-white hover:bg-[#252525] hover:text-white transition font-medium">Contact Ministry</a>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link to="/dashboard" className="text-[14px] font-bold bg-[#e0fd72] border border-black rounded-full px-7 py-3 hover:brightness-95 transition shadow-sm inline-block">Open dashboard →</Link>
            </motion.div>
          </div>
        </div>
      </nav>

      <section className="max-w-[1360px] mx-auto px-6 md:px-8 pt-10 md:pt-14">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-black rounded-[36px] p-8 md:p-10 lg:p-12 flex flex-col relative overflow-hidden min-h-[560px]"
          >
            {/* Top Diagnostic Strip - synchronized with headline active color */}
            <div className="absolute top-0 left-0 right-0 h-2.5 flex overflow-hidden">
              {STRIP_COLORS.map((c, i) => (
                <motion.span
                  key={c.bg}
                  className="flex-1 cursor-pointer transition-all"
                  style={{ backgroundColor: c.bg }}
                  animate={{
                    opacity: activeColorIdx === i ? 1 : 0.65,
                    scaleY: activeColorIdx === i ? 1.6 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setActiveColorIdx(i)}
                  title={`Diagnostic Band: ${c.name}`}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="inline-flex items-center gap-2 text-xs font-bold tracking-widest border border-black rounded-full px-4 py-2 w-fit bg-[#f5f3ea] mt-2"
            >
              GOMBE STATE • MINISTRY OF HEALTH • PILOT 2026
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="font-black leading-[0.84] tracking-tighter mt-8 select-none"
              style={{fontFamily:'"Mona Sans", sans-serif', letterSpacing:'-3px', fontWeight:900}}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {HERO_WORDS.map((item, idx) => {
                const isActive = activeWordIdx === idx
                const currentColor = STRIP_COLORS[activeColorIdx].bg
                const currentGlow = STRIP_COLORS[activeColorIdx].glow

                return (
                  <div
                    key={item.text}
                    className="block text-[52px] md:text-[72px] lg:text-[84px] cursor-pointer"
                    onClick={() => {
                      setActiveWordIdx(idx)
                      setActiveColorIdx((prev) => (prev + 1) % STRIP_COLORS.length)
                    }}
                    onMouseEnter={() => setActiveWordIdx(idx)}
                  >
                    <span className="relative inline-block px-3 md:px-4 py-0.5 md:py-1 my-0.5">
                      {/* UNIVERSE LEVEL FRAMER MOTION MORPHING PILL */}
                      {isActive && (
                        <motion.span
                          layoutId="heroActiveColorPill"
                          className="absolute inset-0 border-2 border-black rounded-2xl md:rounded-[24px] pointer-events-none -z-10"
                          style={{
                            backgroundColor: currentColor,
                            rotate: item.rotate,
                            boxShadow: `0 14px 38px -6px ${currentGlow}, 0 4px 16px 0 rgba(0,0,0,0.08)`,
                          }}
                          initial={false}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 26,
                            mass: 0.85,
                          }}
                        >
                          {/* Cosmic micro-spark badge */}
                          <motion.span
                            key={`spark-${activeWordIdx}-${activeColorIdx}`}
                            initial={{ scale: 0, rotate: -60 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 60 }}
                            transition={{ type: "spring", stiffness: 500, damping: 20 }}
                            className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-[#252525] text-[#e0fd72] text-[10px] font-black flex items-center justify-center border border-black shadow-md"
                          >
                            ✦
                          </motion.span>
                        </motion.span>
                      )}

                      <motion.span
                        animate={{
                          scale: isActive ? 1.02 : 1,
                          y: isActive ? -1 : 0,
                          opacity: isActive ? 1 : 0.82,
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className="relative z-10 block"
                      >
                        {item.text}
                      </motion.span>
                    </span>
                  </div>
                )
              })}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-6 text-[16px] md:text-[17px] leading-relaxed text-[#252525]/70 max-w-[52ch]"
            >
              VeloxDx reads 10-parameter urine strips in under 60 seconds, stores results on-device when offline, and syncs to a Ministry-ready dashboard over Wi-Fi or GSM. Built for rural PHCs with unreliable power and connectivity.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#how"
                className="bg-[#252525] text-white rounded-full px-8 py-4 text-base font-bold hover:bg-black transition shadow-sm inline-block"
              >
                Start a pilot in your LGA →
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#specs"
                className="px-8 py-4 border-2 border-black rounded-full text-base font-semibold bg-white hover:bg-[#f5f3ea] transition inline-block"
              >
                View specifications
              </motion.a>
            </motion.div>
            <div className="mt-10 grid grid-cols-3 gap-4 pt-6 border-t border-black/10">
              <motion.div whileHover={{ y: -3 }}>
                <div className="font-black text-2xl" style={{fontFamily:'"Mona Sans", sans-serif'}}>
                  <AnimatedCounter value={40} suffix="+" />
                </div>
                <div className="text-xs font-bold tracking-widest opacity-60">CLINICS</div>
              </motion.div>
              <motion.div whileHover={{ y: -3 }}>
                <div className="font-black text-2xl" style={{fontFamily:'"Mona Sans", sans-serif'}}>
                  <AnimatedCounter value={11} />
                </div>
                <div className="text-xs font-bold tracking-widest opacity-60">LGAs</div>
              </motion.div>
              <motion.div whileHover={{ y: -3 }}>
                <div className="font-black text-2xl" style={{fontFamily:'"Mona Sans", sans-serif'}}>
                  <AnimatedCounter value={1204} />
                </div>
                <div className="text-xs font-bold tracking-widest opacity-60">RECORDS</div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            <div className="bg-[#bbdafe] border border-black rounded-[36px] p-6 flex flex-col md:flex-row gap-6">
              <TiltCard className="flex-1">
                <div className="bg-white border border-black rounded-[24px] p-5 flex flex-col h-full">
                  <div className="flex justify-between text-xs font-bold tracking-widest">
                    <span>FIELD UNIT 01</span>
                    <span>2026</span>
                  </div>
                  <img src="/assets/hero-1.png" alt="VeloxDx field unit" className="w-full aspect-[4/3] object-cover rounded-2xl border border-black mt-4" />
                  <div className="mt-4">
                    <div className="font-bold text-sm">Gombe PHC — Yamaltu</div>
                    <div className="text-xs text-black/60">Deployed Jan 2026 • 312 tests</div>
                  </div>
                </div>
              </TiltCard>

              <div className="w-full md:w-[44%] flex flex-col gap-6">
                <TiltCard>
                  <div className="bg-[#fedcdd] border border-black rounded-[24px] p-5 h-full">
                    <div className="text-xs font-bold tracking-widest flex justify-between">
                      <span>CALIBRATION</span>
                      <span>LAB</span>
                    </div>
                    <img src="/assets/hero-2.png" alt="Strip" className="h-32 mt-3 w-full object-cover rounded-xl border border-black" />
                    <div className="text-sm font-bold mt-2">10-parameter strip</div>
                    <div className="text-xs text-black/60">512 steps/pad • 45°</div>
                  </div>
                </TiltCard>

                <TiltCard>
                  <div className="bg-[#252525] text-white rounded-[24px] p-5 flex-1 border border-black h-full flex flex-col justify-between">
                    <div>
                      <div className="text-xs tracking-widest opacity-60 font-bold">SYNC STATUS</div>
                      <div className="font-black text-3xl mt-1" style={{fontFamily:'"Mona Sans", sans-serif'}}>
                        <AnimatedCounter value={1204} />
                      </div>
                      <div className="text-xs opacity-70">records synced • 37 on SD</div>
                    </div>
                    <div className="mt-3 h-2 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "92%" }}
                        transition={{ duration: 1.4, delay: 0.6, ease: "easeOut" }}
                        className="h-full bg-[#e0fd72]"
                      />
                    </div>
                  </div>
                </TiltCard>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <TiltCard>
                <div className="bg-white border border-black rounded-[28px] p-5 h-full flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold tracking-widest flex justify-between">
                      <span>ESP32-WROOM-32</span>
                      <span>SECURE</span>
                    </div>
                    <img src="/assets/clinic.png" alt="Clinic" className="h-36 w-full object-cover rounded-2xl border border-black mt-3" />
                  </div>
                  <div className="flex justify-between mt-3 text-sm items-center">
                    <span className="font-bold text-xs">Biliri LGA Health Centre</span>
                    <span className="text-xs bg-[#e0fd72] border border-black rounded-full px-2.5 py-0.5 flex items-center gap-1.5 font-bold">
                      <motion.span
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                        className="w-2 h-2 rounded-full bg-emerald-600 inline-block"
                      />
                      Live
                    </span>
                  </div>
                </div>
              </TiltCard>

              <LiveTelemetryTicker />
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="max-w-[1360px] mx-auto px-6 md:px-8 mt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="bg-white border border-black rounded-[36px] p-8 md:p-12"
        >
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
            <div>
              <div className="text-xs font-black tracking-widest">HOW IT WORKS</div>
              <h2 className="font-black tracking-tighter leading-[0.85] text-[44px] md:text-[62px] mt-3" style={{fontFamily:'"Mona Sans", sans-serif', letterSpacing:'-2.8px', fontWeight:900}}>
                <span className="block">Results you</span>
                <span className="block bg-[#e0fd72] inline-block px-3 border border-black rounded-xl rotate-[-0.5deg]">can act on</span>
                <span className="block">immediately</span>
              </h2>
              <p className="mt-6 text-[16px] leading-relaxed text-[#252525]/70 max-w-[52ch]">From strip to Ministry report in three steps. No lab, no delay, no lost records — even when the network is down.</p>
              <div className="mt-8 flex gap-4">
                <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Link to="/dashboard" className="bg-[#252525] text-white rounded-full px-7 py-3.5 text-base font-bold hover:bg-black transition inline-block">Explore live dashboard</Link>
                </motion.div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {[
                { num: '1', title: 'Place strip & close lid', desc: 'High-CRI white LED illuminates uniformly. Light-tight chamber eliminates ambient skew.', bg: 'bg-[#f5f3ea]' },
                { num: '2', title: 'Auto-scan 10 pads in 8 seconds', desc: '28BYJ-48 stepper moves 512 steps/pad, TCS34725 reads R/G/B/C per pad.', bg: 'bg-[#bbdafe]' },
                { num: '3', title: 'Store, classify, sync', desc: 'Nearest RGB match → Negative/Trace/+/++/+++ → queue → SD fallback → Ministry CSV.', bg: 'bg-[#e0fd72]' },
              ].map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  whileHover={{ x: 6, transition: { duration: 0.2 } }}
                  className={`${step.bg} border border-black rounded-[24px] p-6 flex gap-5 cursor-default transition-shadow hover:shadow-sm`}
                >
                  <div className="w-12 h-12 rounded-full bg-[#252525] text-white grid place-items-center font-black text-xl shrink-0">{step.num}</div>
                  <div>
                    <div className="font-bold">{step.title}</div>
                    <div className="text-sm text-black/60 mt-1">{step.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-10">
            <motion.div whileHover={{ y: -6 }} className="bg-[#fedcdd] border border-black rounded-[24px] p-8 text-center transition-shadow">
              <div className="font-black text-4xl" style={{fontFamily:'"Mona Sans", sans-serif'}}>
                <AnimatedCounter value={40} suffix="+" />
              </div>
              <div className="text-sm font-bold tracking-widest mt-2">CLINICS PILOTED</div>
              <div className="text-sm text-black/60 mt-2">Across Gombe, single-CHC to mobile outreaches</div>
            </motion.div>
            <motion.div whileHover={{ y: -6 }} className="bg-[#bbdafe] border border-black rounded-[24px] p-8 text-center transition-shadow">
              <div className="font-black text-4xl" style={{fontFamily:'"Mona Sans", sans-serif'}}>
                <AnimatedCounter value={11} />
              </div>
              <div className="text-sm font-bold tracking-widest mt-2">LGAs MAPPED</div>
              <div className="text-sm text-black/60 mt-2">Dummy GPS ready for real clinic coordinates</div>
            </motion.div>
            <motion.div whileHover={{ y: -6 }} className="bg-[#f3ea9a] border border-black rounded-[24px] p-8 text-center transition-shadow">
              <div className="font-black text-4xl" style={{fontFamily:'"Mona Sans", sans-serif'}}>
                <AnimatedCounter value={8} suffix="s" />
              </div>
              <div className="text-sm font-bold tracking-widest mt-2">MEDIAN READ</div>
              <div className="text-sm text-black/60 mt-2">LED warmup 120ms, integration 154ms</div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SPECIFICATIONS */}
      <section className="max-w-[1360px] mx-auto px-6 md:px-8 mt-8" id="specs">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="bg-[#f5f3ea] border border-black rounded-[36px] p-8 md:p-10 space-y-8"
        >
          <div className="flex items-center gap-3 text-xs font-black tracking-widest">
            <span className="w-2 h-2 bg-[#e0fd72] border border-black rounded-full"></span> DEVICE & BACKEND
          </div>

          {/* Interactive Strip Scanner */}
          <StripScanner />

          <h3 className="font-black text-3xl md:text-4xl tracking-tighter mt-3" style={{fontFamily:'"Mona Sans", sans-serif'}}>Everything you need to run a rural lab</h3>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <TiltCard>
              <div className="bg-white border border-black rounded-[24px] overflow-hidden transition-shadow h-full">
                <img src="/assets/hero-1.png" alt="Device" className="h-56 w-full object-cover border-b border-black" />
                <div className="p-6">
                  <div className="text-xs font-black tracking-widest">01 — HARDWARE</div>
                  <div className="text-lg font-black mt-2" style={{fontFamily:'"Mona Sans", sans-serif'}}>ESP32 + TCS34725 + 28BYJ-48</div>
                  <div className="text-sm text-black/60 mt-2">I2C 21/22, LED 4, Stepper 26/25/33/32, SD 23/19/18/15. 5V motor, 3.3V logic.</div>
                </div>
              </div>
            </TiltCard>

            <TiltCard>
              <div className="bg-white border border-black rounded-[24px] overflow-hidden transition-shadow h-full">
                <img src="/assets/hero-2.png" alt="Strip" className="h-56 w-full object-cover border-b border-black" />
                <div className="p-6">
                  <div className="text-xs font-black tracking-widest">02 — FIRMWARE</div>
                  <div className="text-lg font-black mt-2" style={{fontFamily:'"Mona Sans", sans-serif'}}>Color calibration</div>
                  <div className="text-sm text-black/60 mt-2">512 steps/pad, clear-normalized RGB Euclidean to Negative … +++ per marker.</div>
                </div>
              </div>
            </TiltCard>

            <TiltCard>
              <div className="bg-white border border-black rounded-[24px] overflow-hidden transition-shadow h-full">
                <img src="/assets/clinic.png" alt="Clinic" className="h-56 w-full object-cover border-b border-black" />
                <div className="p-6">
                  <div className="text-xs font-black tracking-widest">03 — SYNC</div>
                  <div className="text-lg font-black mt-2" style={{fontFamily:'"Mona Sans", sans-serif'}}>Offline-first queue</div>
                  <div className="text-sm text-black/60 mt-2">Wi-Fi or SIM800L, SD JSON fallback, retry 15m, unique (device,patient,time).</div>
                </div>
              </div>
            </TiltCard>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <motion.div whileHover={{ y: -4 }} className="bg-white border border-black rounded-[24px] p-6 transition-shadow">
              <div className="font-black">Technical specifications</div>
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div><div className="font-bold">Sensor</div><div className="text-black/60">TCS34725, 154ms, 4× gain</div></div>
                <div><div className="font-bold">Power</div><div className="text-black/60">5V 1A motor, 3.3V logic, common GND</div></div>
                <div><div className="font-bold">Storage</div><div className="text-black/60">MicroSD FAT32, JSON</div></div>
                <div><div className="font-bold">Connectivity</div><div className="text-black/60">Wi-Fi HTTP POST / SIM800L AT</div></div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -4 }} className="bg-[#e0fd72] border border-black rounded-[24px] p-6 transition-shadow">
              <div className="font-black">For the Ministry</div>
              <div className="mt-4 text-sm text-black/70">Filter by device, LGA, date → paginated table → one-click CSV. Failed jobs visible, retryable. Built for 100+ clinics on `database` queue (or `redis` at scale).</div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
                <Link to="/dashboard" className="inline-block mt-4 bg-[#252525] text-white rounded-full px-6 py-2.5 text-sm font-bold hover:bg-black transition">Open dashboard</Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* DEPLOYMENTS */}
      <section id="deployments" className="max-w-[1360px] mx-auto px-6 md:px-8 mt-8">
        <div className="flex items-end justify-between mb-6">
          <h3 className="font-black text-3xl md:text-4xl tracking-tighter" style={{fontFamily:'"Mona Sans", sans-serif', letterSpacing:'-1.5px'}}>Where we’re deployed</h3>
          <span className="text-sm border border-black rounded-full px-4 py-2 bg-white font-bold">3 active pilots</span>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div whileHover={{ y: -6 }} className="bg-[#fedcdd] border border-black rounded-[32px] overflow-hidden transition-shadow">
            <div className="h-56 bg-white border-b border-black grid place-items-center p-6">
              <div className="w-full h-full bg-[#f5f3ea] border border-black rounded-2xl grid place-items-center">
                <span className="font-black text-xl">Gombe • 40 clinics</span>
              </div>
            </div>
            <div className="p-6">
              <div className="font-black text-lg" style={{fontFamily:'"Mona Sans", sans-serif'}}>Gombe State</div>
              <div className="text-sm text-black/60 mt-1">40 PHCs, 1,204 records, 11 LGAs. SD fallback 3.2% of posts.</div>
              <div className="mt-4 flex gap-2">
                <span className="text-xs bg-white border border-black rounded-full px-3 py-1">Offline 92%</span>
                <span className="text-xs bg-[#e0fd72] border border-black rounded-full px-3 py-1">Live</span>
              </div>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -6 }} className="bg-[#bbdafe] border border-black rounded-[32px] overflow-hidden transition-shadow">
            <div className="h-56 bg-white border-b border-black grid place-items-center p-6">
              <div className="w-full h-full bg-[#252525] rounded-2xl grid place-items-center text-white font-black">Ghana • 2G</div>
            </div>
            <div className="p-6">
              <div className="font-black text-lg" style={{fontFamily:'"Mona Sans", sans-serif'}}>Northern Region</div>
              <div className="text-sm text-black/60 mt-1">SIM800L batch POST, duplicate-safe unique key.</div>
              <div className="mt-4 flex gap-2">
                <span className="text-xs bg-white border border-black rounded-full px-3 py-1">SIM800L</span>
                <span className="text-xs bg-white border border-black rounded-full px-3 py-1">Batch</span>
              </div>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -6 }} className="bg-[#e2dcfd] border border-black rounded-[32px] overflow-hidden transition-shadow">
            <div className="h-56 bg-white border-b border-black grid place-items-center p-6">
              <div className="w-full h-full bg-white border-2 border-black rounded-2xl grid place-items-center font-mono text-sm">Negative → +++</div>
            </div>
            <div className="p-6">
              <div className="font-black text-lg" style={{fontFamily:'"Mona Sans", sans-serif'}}>Lab validation</div>
              <div className="text-sm text-black/60 mt-1">RGB Euclidean per-pad, 5-band thresholds.</div>
              <div className="mt-4 flex gap-2">
                <span className="text-xs bg-white border border-black rounded-full px-3 py-1">Lab</span>
                <span className="text-xs bg-[#c7f8d9] border border-black rounded-full px-3 py-1">Validated</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Live Interactive Surveillance Radar */}
        <div className="mt-8">
          <GombeRadarMap />
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="max-w-[1360px] mx-auto px-6 md:px-8 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="bg-[#252525] text-white rounded-[36px] p-8 md:p-10 border border-black"
        >
          <div className="flex flex-wrap gap-2 text-xs tracking-widest opacity-60 font-black">
            <span>CAPABILITIES</span>
          </div>
          <h3 className="font-black text-4xl md:text-5xl leading-none mt-3" style={{fontFamily:'"Mona Sans", sans-serif'}}>Everything to run screening at scale</h3>
          <div className="grid md:grid-cols-5 gap-4 mt-8 text-sm">
            {[
              { num: '01', title: 'Device', desc: 'ESP32 firmware, LED timing, stepper control.', bg: 'bg-[#fedcdd]' },
              { num: '02', title: 'Calibration', desc: 'Per-marker tables, clear-normalized.', bg: 'bg-[#bbdafe]' },
              { num: '03', title: 'Sync', desc: 'Queue, 3× backoff, SD fallback.', bg: 'bg-[#e0fd72]' },
              { num: '04', title: 'Dashboard', desc: 'Filter, sort, CSV for Ministry.', bg: 'bg-[#f3ea9a]' },
              { num: '05', title: 'Training', desc: 'LGA workshops + drills.', bg: 'bg-[#c7f8d9]' },
            ].map(item => (
              <motion.div
                key={item.num}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`${item.bg} text-[#252525] rounded-[24px] p-6 border border-black cursor-default transition-shadow`}
              >
                <div className="text-xs font-black">{item.num}</div>
                <div className="font-black mt-2" style={{fontFamily:'"Mona Sans", sans-serif'}}>{item.title}</div>
                <div className="text-sm text-black/60 mt-1">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-[1360px] mx-auto px-6 md:px-8 mt-8">
        <div className="flex items-center gap-3 text-xs font-black tracking-widest">
          <span className="w-3 h-3 bg-[#e0fd72] border border-black rounded-full"></span> TESTIMONIALS
        </div>
        <h3 className="font-black text-3xl md:text-4xl tracking-tighter mt-3" style={{fontFamily:'"Mona Sans", sans-serif'}}>Trusted by frontline teams</h3>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <motion.div whileHover={{ y: -6 }} className="bg-[#fedcdd] border border-black rounded-[32px] p-8 transition-shadow">
            <div className="text-sm font-black">Ayesha K. — CHO, Yamaltu</div>
            <div className="text-[17px] leading-snug mt-3 font-medium">“We used to guess the color. Now we have a record that the next shift trusts.”</div>
            <div className="text-xs text-black/60 mt-4">312 tests • Yamaltu PHC</div>
          </motion.div>
          <motion.div whileHover={{ y: -6 }} className="bg-[#e2dcfd] border border-black rounded-[32px] p-8 transition-shadow">
            <div className="text-sm font-black">Daniel R. — Lab Lead</div>
            <div className="text-[17px] leading-snug mt-3 font-medium">“Sync just works. Even on 2G the queue clears when Wi-Fi returns.”</div>
            <div className="text-xs text-black/60 mt-4">Northern Region pilot</div>
          </motion.div>
          <motion.div whileHover={{ y: -6 }} className="bg-[#c7f8d9] border border-black rounded-[32px] p-8 transition-shadow">
            <div className="text-sm font-black">Sarah M. — Ministry</div>
            <div className="text-[17px] leading-snug mt-3 font-medium">“One filter, one CSV. Our monthly report went from days to minutes.”</div>
            <div className="text-xs text-black/60 mt-4">Gombe State MOH</div>
          </motion.div>
        </div>
      </section>

      {/* FAQS */}
      <section id="faqs" className="max-w-[1360px] mx-auto px-6 md:px-8 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 bg-white border border-black rounded-[36px] p-8 md:p-10"
        >
          <div>
            <div className="text-xs font-black tracking-widest">QUESTIONS</div>
            <h3 className="font-black text-[40px] leading-none tracking-tighter mt-3" style={{fontFamily:'"Mona Sans", sans-serif'}}>What you need<br/>to start</h3>
            <p className="text-sm text-black/60 mt-4 max-w-[36ch]">Everything for a one-week pilot: one strip per band, LGA list, one API key.</p>
          </div>
          <AnimatedFAQ
            items={[
              { q: 'What can you screen?', a: '10-parameter urine strips today. Swap calibration tables for other chemistries.' },
              { q: 'What do you need from us?', a: 'One sample strip per result band, your LGA list, and one device API key.' },
              { q: 'How fast is deployment?', a: 'Flash ESP32, seed devices, run queue:work — pilot in a week. SD covers gaps.' },
              { q: 'Does it work offline?', a: 'Yes. Writes to SD as timestamped JSON, retries every 15 minutes, marks synced on success.' },
            ]}
          />
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer id="footer" className="mt-8">
        <div className="max-w-[1360px] mx-auto px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="bg-[#252525] text-white rounded-[36px] p-8 md:p-12 border border-black"
          >
            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10">
              <div>
                <h3 className="font-black text-[42px] md:text-[56px] leading-[0.85] tracking-tighter" style={{fontFamily:'"Mona Sans", sans-serif'}}>Let's run<br/>a pilot <span className="text-[#e0fd72]">in your LGA</span></h3>
                <p className="text-base text-white/70 mt-4 max-w-[48ch]">From strip to Ministry CSV in minutes. Let’s make every test count.</p>
                <div className="flex flex-wrap gap-4 mt-8">
                  <motion.a
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    href="mailto:hello@veloxdx.health"
                    className="bg-[#e0fd72] text-[#252525] border border-black rounded-full px-8 py-4 text-base font-black inline-block"
                  >
                    hello@veloxdx.health — let's talk
                  </motion.a>
                  <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/dashboard" className="border border-white rounded-full px-8 py-4 text-base font-bold inline-block hover:bg-white/10 transition">Open dashboard</Link>
                  </motion.div>
                </div>
              </div>
              <div className="bg-white text-[#252525] rounded-[32px] p-8">
                <div className="text-xs font-black tracking-widest">VEL OX DX</div>
                <div className="grid grid-cols-3 gap-6 mt-6 text-sm">
                  <div>
                    <div className="font-black">Explore</div>
                    <a className="block hover:underline mt-2" href="#deployments">Deployments</a>
                    <a className="block hover:underline" href="#specs">Specs</a>
                    <a className="block hover:underline" href="#how">How it works</a>
                  </div>
                  <div>
                    <div className="font-black">Direct</div>
                    <a className="block hover:underline mt-2" href="mailto:hello@veloxdx.health">Email</a>
                    <Link className="block hover:underline" to="/dashboard">Dashboard</Link>
                    <a className="block hover:underline" href="/backend/README.md">Docs</a>
                  </div>
                  <div>
                    <div className="font-black">Stack</div>
                    <div className="mt-2">ESP32</div>
                    <div>Laravel 11</div>
                    <div>React</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-4 text-xs text-white/60">
              <span>© 2026 VeloxDx — Portable diagnostics for rural clinics. All rights reserved.</span>
              <span className="flex gap-6"><a href="#" className="hover:underline">Privacy</a><a href="#" className="hover:underline">Terms</a></span>
            </div>
          </motion.div>
        </div>
        <div className="text-center text-xs text-black/40 py-6">Mona Sans • Tailwind • Professional health system</div>
      </footer>
    </div>
  )
}
