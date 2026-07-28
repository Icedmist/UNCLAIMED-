import { useState } from 'react'
import { motion } from 'framer-motion'
import { GOMBE_LGAS } from '../lib/gombe'

export default function GombeRadarMap({ activeLGA, onSelectLGA }) {
  const [hoveredLGA, setHoveredLGA] = useState(null)
  const selected = (activeLGA && GOMBE_LGAS.find(l => l.lga === activeLGA)) || hoveredLGA || GOMBE_LGAS[0]

  return (
    <div className="bg-white border border-black rounded-[28px] p-6 md:p-8">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping inline-block"></span>
            <span className="text-xs font-black tracking-widest">GOMBE STATE SURVEILLANCE RADAR</span>
          </div>
          <h4 className="font-black text-xl mt-1" style={{fontFamily:'"Mona Sans", sans-serif'}}>
            11 LGAs • 40 Connected PHCs
          </h4>
        </div>
        <span className="text-xs font-mono bg-[#f5f3ea] border border-black px-3 py-1 rounded-full">
          Selected: {selected.lga} {selected.devices.length > 0 ? `(${selected.devices[0]})` : '(Standby)'}
        </span>
      </div>

      <div className="relative bg-[#f5f3ea] rounded-2xl border-2 border-black h-[320px] md:h-[360px] overflow-hidden p-4">
        {/* Radar grid backdrop */}
        <div className="absolute inset-0 pointer-events-none opacity-10" style={{backgroundImage: 'radial-gradient(circle at center, #252525 1px, transparent 1px)', backgroundSize: '24px 24px'}}></div>
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-15">
          <div className="w-[260px] h-[260px] rounded-full border border-black animate-spin" style={{ animationDuration: '24s' }}></div>
          <div className="w-[180px] h-[180px] rounded-full border border-black absolute"></div>
          <div className="w-[100px] h-[100px] rounded-full border border-black absolute"></div>
        </div>

        {/* LGA Markers */}
        {GOMBE_LGAS.map(l => {
          const isSelected = selected.lga === l.lga
          const x = ((l.lng - 10.7) / 1.0) * 100
          const y = (1 - (l.lat - 9.6) / 1.5) * 100

          return (
            <div
              key={l.lga}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
              style={{ left: `${x}%`, top: `${y}%` }}
              onMouseEnter={() => setHoveredLGA(l)}
              onMouseLeave={() => setHoveredLGA(null)}
              onClick={() => onSelectLGA && onSelectLGA(l.lga)}
            >
              <div className="relative flex items-center justify-center">
                {l.devices.length > 0 && (
                  <motion.div
                    animate={{ scale: [1, 2.2, 1], opacity: [0.8, 0, 0.8] }}
                    transition={{ repeat: Infinity, duration: 2.4, ease: "easeOut" }}
                    className="absolute w-8 h-8 rounded-full bg-[#e0fd72] -z-10"
                  />
                )}

                <motion.div
                  whileHover={{ scale: 1.25 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-6 h-6 rounded-full border border-black flex items-center justify-center text-[10px] font-black transition-colors ${
                    isSelected ? 'bg-[#252525] text-white shadow-md' : l.devices.length > 0 ? 'bg-[#e0fd72] text-[#252525]' : 'bg-white text-black/60'
                  }`}
                >
                  {l.devices.length > 0 ? '⚡' : '•'}
                </motion.div>
              </div>

              <div className={`text-[10px] font-bold text-center mt-1 whitespace-nowrap px-1.5 py-0.5 rounded-full border border-black transition ${
                isSelected ? 'bg-[#252525] text-white' : 'bg-white text-[#252525]'
              }`}>
                {l.lga}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-black/60 flex-wrap gap-2">
        <span>⚡ Active pilot devices (Gombe, Akko, Billiri)</span>
        <span>Click any LGA to inspect status</span>
      </div>
    </div>
  )
}
