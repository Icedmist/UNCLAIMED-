import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function AnimatedFAQ({ items }) {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <div className="space-y-3">
      {items.map((faq, idx) => {
        const isOpen = openIdx === idx
        return (
          <div
            key={faq.q}
            className={`border border-black rounded-2xl transition-colors duration-200 overflow-hidden ${
              isOpen ? 'bg-white shadow-sm' : 'bg-[#f5f3ea] hover:bg-white/80'
            }`}
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-base select-none"
            >
              <span>{faq.q}</span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="w-7 h-7 rounded-full bg-[#252525] text-white flex items-center justify-center font-black text-sm shrink-0"
              >
                +
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="px-5 pb-5 text-sm text-black/70 leading-relaxed border-t border-black/5 pt-3">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
