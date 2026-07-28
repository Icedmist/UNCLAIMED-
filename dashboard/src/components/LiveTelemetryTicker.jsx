import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TELEMETRY_STREAM = [
  { id: 1, clinic: 'Yamaltu PHC', lga: 'Yamaltu/Deba', device: 'VELOX_GMB_01', result: 'All 10 Normal', status: 'Wi-Fi 24ms', time: 'Just now' },
  { id: 2, clinic: 'Billiri Health Post', lga: 'Billiri', device: 'VELOX_GMB_03', result: 'PRO: Trace, GLU: Neg', status: 'Wi-Fi 18ms', time: '12s ago' },
  { id: 3, clinic: 'Akko Maternal Center', lga: 'Akko', device: 'VELOX_GMB_02', result: 'NIT: Pos, LEU: +', status: 'GPRS Fallback', time: '45s ago' },
  { id: 4, clinic: 'Dukku District PHC', lga: 'Dukku', device: 'VELOX_GMB_01', result: '10/10 Clear', status: 'SD Queue Synced', time: '1m ago' },
  { id: 5, clinic: 'Kaltungo General Post', lga: 'Kaltungo', device: 'VELOX_GMB_02', result: 'BLO: Trace, pH: 6.5', status: 'Wi-Fi 31ms', time: '2m ago' },
]

export default function LiveTelemetryTicker() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % TELEMETRY_STREAM.length)
    }, 3200)
    return () => clearInterval(timer)
  }, [])

  const item = TELEMETRY_STREAM[index]

  return (
    <div className="bg-[#252525] text-white rounded-[24px] p-5 border border-black overflow-hidden relative">
      <div className="flex items-center justify-between text-xs tracking-widest opacity-60 font-bold mb-2">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          LIVE PHC TELEMETRY
        </span>
        <span className="font-mono text-[10px]">{item.time}</span>
      </div>

      <div className="h-14 relative flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="w-full flex items-center justify-between gap-3"
          >
            <div>
              <div className="font-bold text-sm truncate">{item.clinic} — {item.lga}</div>
              <div className="text-xs text-[#e0fd72] font-mono mt-0.5">{item.result}</div>
            </div>
            <div className="text-right shrink-0">
              <span className="text-[10px] font-mono border border-white/20 px-2 py-0.5 rounded-full bg-white/5 block">
                {item.device}
              </span>
              <span className="text-[10px] text-white/50 block mt-1">
                {item.status}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
        <span>Records synced today: <strong className="text-white">1,204</strong></span>
        <span className="text-[#e0fd72] font-bold">● Network healthy</span>
      </div>
    </div>
  )
}
