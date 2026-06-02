"use client"

import { motion } from "framer-motion"
import { 
  Clock, 
  Church, 
  Camera, 
  Martini, 
  UtensilsCrossed, 
  Cake, 
  Music, 
  PartyPopper 
} from "lucide-react"

const schedule = [
  { time: "15:30", event: "Arrivo Ospiti", icon: Clock, description: "Accoglienza presso la Chiesa di San Giorgio" },
  { time: "16:00", event: "Cerimonia", icon: Church, description: "Rito religioso" },
  { time: "17:00", event: "Foto di Gruppo", icon: Camera, description: "Sessione fotografica con tutti gli ospiti" },
  { time: "18:30", event: "Aperitivo", icon: Martini, description: "Cocktail nei giardini di Villa Acquamarina" },
  { time: "20:00", event: "Cena", icon: UtensilsCrossed, description: "Cena gourmet sulla terrazza panoramica" },
  { time: "22:00", event: "Taglio Torta", icon: Cake, description: "Il momento più dolce della serata" },
  { time: "22:30", event: "Primo Ballo", icon: Music, description: "Il ballo degli sposi" },
  { time: "23:00", event: "After Party", icon: PartyPopper, description: "Festa e balli fino a tarda notte" },
]

export function DayProgram() {
  return (
    <section id="programma" className="py-32 bg-secondary/30">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-champagne mb-4">
            Il Programma
          </p>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-foreground">
            della Giornata
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-champagne/30" />

          {/* Schedule Items */}
          <div className="space-y-8">
            {schedule.map((item, index) => (
              <motion.div
                key={item.event}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex items-center gap-6 md:gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`flex-1 pl-14 md:pl-0 ${
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <div
                    className={`${
                      index % 2 === 0 ? "md:ml-auto" : "md:mr-auto"
                    } max-w-sm`}
                  >
                    <span className="font-sans text-xs tracking-[0.3em] uppercase text-champagne">
                      {item.time}
                    </span>
                    <h3 className="font-serif text-2xl font-light text-foreground mt-1">
                      {item.event}
                    </h3>
                    <p className="font-sans text-sm text-muted-foreground mt-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Icon */}
                <div className="absolute left-0 md:relative md:left-auto flex items-center justify-center w-12 h-12 rounded-full bg-background border border-champagne/40 shadow-sm z-10">
                  <item.icon className="w-5 h-5 text-champagne" />
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
