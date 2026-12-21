"use client"

import { motion } from "motion/react"
import { Heart, Star, Sparkles } from "lucide-react"

const hearts = [
  { left: "8%", size: 22, delay: 0, duration: 9, color: "text-pink-500/25" },
  { left: "15%", size: 16, delay: 2, duration: 11, color: "text-rose-400/20" },
  { left: "25%", size: 26, delay: 4, duration: 8, color: "text-pink-400/25" },
  { left: "38%", size: 14, delay: 1, duration: 12, color: "text-purple-400/20" },
  { left: "52%", size: 20, delay: 3, duration: 10, color: "text-pink-300/20" },
  { left: "63%", size: 24, delay: 5, duration: 9, color: "text-rose-300/25" },
  { left: "74%", size: 15, delay: 2, duration: 11, color: "text-purple-300/20" },
  { left: "85%", size: 28, delay: 4, duration: 8, color: "text-pink-500/20" },
  { left: "92%", size: 18, delay: 1, duration: 10, color: "text-rose-400/25" },
]

const stars = [
  { top: "12%", left: "20%", size: 10, delay: 0 },
  { top: "22%", left: "75%", size: 8, delay: 0.8 },
  { top: "35%", left: "10%", size: 12, delay: 1.6 },
  { top: "45%", left: "88%", size: 9, delay: 0.4 },
  { top: "55%", left: "30%", size: 7, delay: 2 },
  { top: "65%", left: "60%", size: 11, delay: 1.2 },
  { top: "75%", left: "15%", size: 8, delay: 0.6 },
  { top: "85%", left: "80%", size: 10, delay: 1.8 },
  { top: "15%", left: "50%", size: 7, delay: 2.4 },
  { top: "90%", left: "45%", size: 9, delay: 1 },
]

export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-pink-600/15 blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-purple-600/15 blur-3xl"
        animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full bg-rose-500/10 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, -50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Twinkling stars */}
      {stars.map((star, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute text-white/40"
          style={{ top: star.top, left: star.left }}
          animate={{ opacity: [0.1, 0.7, 0.1], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 3, repeat: Infinity, delay: star.delay, ease: "easeInOut" }}
        >
          {i % 2 === 0 ? <Star size={star.size} fill="currentColor" /> : <Sparkles size={star.size} />}
        </motion.div>
      ))}

      {/* Floating hearts rising */}
      {hearts.map((heart, i) => (
        <motion.div
          key={`heart-${i}`}
          className={`absolute ${heart.color}`}
          style={{ left: heart.left }}
          initial={{ y: "105vh", opacity: 0 }}
          animate={{ y: "-15vh", opacity: [0, 0.8, 0] }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "easeInOut",
          }}
        >
          <motion.div
            animate={{ x: [0, 15, -15, 0], rotate: [-8, 8, -8] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart size={heart.size} fill="currentColor" />
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}
