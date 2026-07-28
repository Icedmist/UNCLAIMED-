import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export const STRIP_PADS = [
  { id: 'LEU', name: 'Leukocytes', color: '#fae8b4', result: 'Negative', r: 245, g: 232, b: 180, c: 512, desc: 'Urinary tract infection marker' },
  { id: 'NIT', name: 'Nitrite', color: '#fefefe', result: 'Negative', r: 254, g: 254, b: 254, c: 520, desc: 'Bacterial reductase detection' },
  { id: 'URO', name: 'Urobilinogen', color: '#fce4c8', result: 'Normal', r: 252, g: 228, b: 200, c: 498, desc: 'Liver function & hemolysis' },
  { id: 'PRO', name: 'Protein', color: '#e8f5b8', result: 'Trace', r: 210, g: 235, b: 150, c: 480, desc: 'Renal parenchymal assessment' },
  { id: 'pH',  name: 'pH Level', color: '#f5ba58', result: '6.0', r: 245, g: 186, b: 88, c: 460, desc: 'Acid-base homeostasis balance' },
  { id: 'BLO', name: 'Blood', color: '#efc842', result: 'Negative', r: 239, g: 200, b: 66, c: 470, desc: 'Hematuria / RBC presence' },
  { id: 'SG',  name: 'Specific Gravity', color: '#3d7a64', result: '1.020', r: 61, g: 122, b: 100, c: 310, desc: 'Kidney concentrating ability' },
  { id: 'KET', name: 'Ketones', color: '#f3d3b8', result: 'Negative', r: 243, g: 211, b: 184, c: 495, desc: 'Metabolic & ketoacidosis status' },
  { id: 'BIL', name: 'Bilirubin', color: '#fae7bb', result: 'Negative', r: 250, g: 231, b: 187, c: 505, desc: 'Biliary obstruction / jaundice' },
  { id: 'GLU', name: 'Glucose', color: '#7fc2a8', result: 'Negative', r: 127, g: 194, b: 168, c: 430, desc: 'Glycosuria & diabetes screening' },
]

export default function StripScanner() {
  const [selectedIdx, setSelectedIdx] = useState(3) // start on Protein
  const [isScanning, setIsScanning] = useState(false)

  const currentPad = STRIP_PADS[selectedIdx]

  useEffect(() => {
    if (!isScanning) return
    const interval = setInterval(() => {
      setSelectedIdx(prev => {
        if (prev >= STRIP_PADS.length - 1) {
          setIsScanning(false)
          return 0
        }
        return prev + 1
      })
    }, 750)
    return () => clearInterval(interval)
  }, [isScanning])

  const handleStartScan = () => {
    setSelectedIdx(0)
    setIsScanning(true)
  }

  return (
    <div className="bg-white border border-black rounded-[28px] p-6 md:p-8 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-[#e0fd72] border border-black inline-block animate-pulse"></span>
            <span className="text-xs font-black tracking-widest">TCS34725 SENSOR SIMULATION</span>
          </div>
          <button
            onClick={handleStartScan}
            disabled={isScanning}
            className="text-xs font-bold border border-black rounded-full px-4 py-1.5 bg-[#252525] text-white hover:bg-black disabled:opacity-50 transition"
          >
            {isScanning ? 'Scanning 10 pads...' : 'Run auto scan (8s)'}
          </button>
        </div>

        <h4 className="font-black text-xl md:text-2xl tracking-tight mt-3" style={{fontFamily:'"Mona Sans", sans-serif'}}>
          10-Parameter optical readout
        </h4>
        <p className="text-xs text-black/60 mt-1">
          Click any pad or run auto-scan to simulate the 28BYJ-48 stepper carriage (512 steps/pad).
        </p>

        {/* PHYSICAL STRIP SIMULATION */}
        <div className="mt-6 bg-[#f5f3ea] border-2 border-black rounded-2xl p-4 relative overflow-hidden">
          <div className="text-[10px] font-mono text-black/50 mb-2 flex justify-between">
            <span>DISPENSARY TRAY #01</span>
            <span>CLEAR-NORMALIZED TCS34725</span>
          </div>

          <div className="relative flex items-center justify-between gap-1.5 bg-white border border-black rounded-xl p-3 shadow-inner">
            {STRIP_PADS.map((pad, idx) => {
              const isActive = selectedIdx === idx
              return (
                <button
                  key={pad.id}
                  onClick={() => { setIsScanning(false); setSelectedIdx(idx); }}
                  className="flex-1 flex flex-col items-center gap-1.5 py-1 rounded-lg transition relative group"
                >
                  {/* The Reagent Pad */}
                  <div
                    className="w-full h-8 rounded-md border border-black transition-transform group-hover:scale-105"
                    style={{ backgroundColor: pad.color }}
                  />
                  <span className={`text-[10px] font-bold font-mono transition-colors ${isActive ? 'text-black font-black' : 'text-black/50'}`}>
                    {pad.id}
                  </span>

                  {/* Optical carriage indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="opticalCarriage"
                      className="absolute -inset-1 border-2 border-black rounded-xl pointer-events-none -z-0 bg-[#e0fd72]/20"
                      transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                    >
                      <motion.div
                        animate={{ opacity: [0.6, 1, 0.6] }}
                        transition={{ repeat: Infinity, duration: 1.2 }}
                        className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-emerald-500 border border-black"
                      />
                    </motion.div>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* SENSOR TELEMETRY CARD */}
      <div className="mt-6 bg-[#252525] text-white rounded-2xl p-5 border border-black">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPad.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#e0fd72] font-black">{currentPad.id}</span>
                <span className="font-bold text-base">{currentPad.name}</span>
                <span className="text-[11px] font-mono border border-white/20 bg-white/10 rounded-full px-2.5 py-0.5">
                  {currentPad.result}
                </span>
              </div>
              <div className="text-xs text-white/60 mt-1">{currentPad.desc}</div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                <span className="text-white/40">R:</span> {currentPad.r} <span className="text-white/40 ml-1">G:</span> {currentPad.g} <span className="text-white/40 ml-1">B:</span> {currentPad.b}
              </div>
              <div className="bg-[#e0fd72] text-[#252525] font-black px-3 py-1.5 rounded-lg border border-black">
                C: {currentPad.c}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
