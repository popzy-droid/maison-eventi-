"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { ChevronDown, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const targetDate = new Date("2026-08-14T16:00:00")

function useCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      const difference = targetDate.getTime() - now.getTime()

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return timeLeft
}

export function HeroSection() {
  const countdown = useCountdown()

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      "Giulia & Edoardo si sposano! 💍\n14 Agosto 2026\nVilla Acquamarina, Portofino\n\nScopri di più: "
    )
    const url = encodeURIComponent(window.location.href)
    window.open(`https://wa.me/?text=${text}${url}`, "_blank")
  }

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Luxury Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt="Giulia & Edoardo Wedding"
          fill
          className="object-cover"
          priority
        />
        {/* Multi-layer luxury overlay for optimal readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-black/15" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-sm tracking-[0.4em] uppercase text-white/90 mb-8 drop-shadow-lg"
        >
          Ci Sposiamo
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-light tracking-wide mb-4 text-white drop-shadow-xl">
            Giulia
          </h1>
          <p className="font-serif text-4xl md:text-5xl lg:text-6xl text-champagne italic mb-4 drop-shadow-lg">
            &
          </p>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-light tracking-wide text-white drop-shadow-xl">
            Edoardo
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 mb-10"
        >
          <p className="font-sans text-base md:text-lg tracking-[0.3em] uppercase text-white/90 drop-shadow-lg">
            14 Agosto 2026
          </p>
          <p className="font-serif text-xl md:text-2xl mt-2 text-white/80 italic drop-shadow-lg">
            Villa Acquamarina, Portofino
          </p>
        </motion.div>

        {/* Enhanced Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex justify-center gap-4 sm:gap-6 md:gap-10 mb-12"
        >
          {[
            { value: countdown.days, label: "Giorni" },
            { value: countdown.hours, label: "Ore" },
            { value: countdown.minutes, label: "Minuti" },
            { value: countdown.seconds, label: "Secondi" },
          ].map((item) => (
            <div key={item.label} className="text-center bg-black/30 backdrop-blur-sm px-3 sm:px-5 md:px-6 py-3 md:py-4 border border-white/20">
              <div className="font-serif text-3xl sm:text-4xl md:text-6xl font-light text-white drop-shadow-lg">
                {String(item.value).padStart(2, "0")}
              </div>
              <div className="font-sans text-[9px] sm:text-[10px] md:text-xs tracking-[0.15em] md:tracking-[0.2em] uppercase text-white/80 mt-1 md:mt-2">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Premium CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            asChild
            size="lg"
            className="bg-champagne hover:bg-champagne/80 text-foreground font-sans text-xs tracking-[0.2em] uppercase px-10 py-6 rounded-none shadow-lg shadow-champagne/30 hover:shadow-xl hover:shadow-champagne/40 transition-all duration-300 hover:-translate-y-0.5"
          >
            <a href="#rsvp">Conferma Presenza</a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={handleWhatsAppShare}
            className="border-white/50 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 hover:border-white/70 font-sans text-xs tracking-[0.2em] uppercase px-8 py-6 rounded-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Condividi
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-white/70" />
        </motion.div>
      </motion.div>
    </section>
  )
}
