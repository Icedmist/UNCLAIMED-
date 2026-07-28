import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function TiltCard({ children, className = '', maxTilt = 8, glare = true }) {
  const cardRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)

  const springX = useSpring(x, { stiffness: 280, damping: 26 })
  const springY = useSpring(y, { stiffness: 280, damping: 26 })

  const rotateX = useTransform(springY, [0, 1], [maxTilt, -maxTilt])
  const rotateY = useTransform(springX, [0, 1], [-maxTilt, maxTilt])

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width)
    y.set((e.clientY - rect.top) / rect.height)
  }

  const handleMouseEnter = () => setIsHovered(true)

  const handleMouseLeave = () => {
    setIsHovered(false)
    x.set(0.5)
    y.set(0.5)
  }

  const glareLeft = useTransform(springX, [0, 1], ['-20%', '80%'])
  const glareTop = useTransform(springY, [0, 1], ['-20%', '80%'])

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative ${className}`}
      >
        {children}

        {glare && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
            style={{
              opacity: isHovered ? 0.22 : 0,
              transition: 'opacity 0.25s ease',
            }}
          >
            <motion.div
              style={{
                background: 'radial-gradient(circle at center, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 60%)',
                width: '150%',
                height: '150%',
                left: glareLeft,
                top: glareTop,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            />
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
