'use client'

import { motion } from 'framer-motion'
import { Code2, Cpu, Sparkles, Zap } from 'lucide-react'

const FloatingElements = () => {
  const elements = [
    { icon: Code2, delay: 0, x: '10%', y: '20%' },
    { icon: Cpu, delay: 2, x: '85%', y: '40%' },
    { icon: Sparkles, delay: 4, x: '15%', y: '70%' },
    { icon: Zap, delay: 6, x: '90%', y: '80%' },
  ]

  return (
    <div className="fixed inset-0 -z-5 pointer-events-none">
      {elements.map((element, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: [0.3, 0.7, 0.3],
            y: [0, -30, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 8,
            delay: element.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: 'absolute',
            left: element.x,
            top: element.y,
          }}
          className="text-white/10"
        >
          <element.icon className="w-8 h-8" />
        </motion.div>
      ))}
    </div>
  )
}

export default FloatingElements