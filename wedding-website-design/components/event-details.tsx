"use client"

import { motion } from "framer-motion"
import { Church, UtensilsCrossed, Music, Shirt } from "lucide-react"

const eventDetails = [
  {
    icon: Church,
    title: "Cerimonia",
    time: "16:00",
    location: "Chiesa di San Giorgio",
    address: "Via San Giorgio, 8 - Portofino",
    description:
      "La cerimonia si terrà nella suggestiva Chiesa di San Giorgio, affacciata sul mare, con vista panoramica sulla costa ligure.",
  },
  {
    icon: UtensilsCrossed,
    title: "Ricevimento",
    time: "18:30",
    location: "Villa Acquamarina",
    address: "Via Privata Villa, 1 - Portofino",
    description:
      "Aperitivo nei giardini all'italiana seguito da una cena gourmet sulla terrazza panoramica della villa.",
  },
  {
    icon: Music,
    title: "After Party",
    time: "23:00",
    location: "Villa Acquamarina",
    address: "Sala degli Specchi",
    description:
      "Musica, balli e divertimento nella storica Sala degli Specchi fino a tarda notte.",
  },
  {
    icon: Shirt,
    title: "Dress Code",
    time: "",
    location: "Black Tie Optional",
    address: "",
    description:
      "Abiti eleganti in tonalità chiare e naturali. Gentlemen: smoking o abito scuro. Ladies: abito lungo o cocktail elegante. Evitate il bianco puro, riservato alla sposa.",
  },
]

export function EventDetails() {
  return (
    <section id="dettagli" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-champagne mb-4">
            Tutto quello che
          </p>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-foreground">
            Dovete Sapere
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {eventDetails.map((detail, index) => (
            <motion.div
              key={detail.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card border border-border p-10 h-full transition-all duration-500 hover:shadow-xl hover:border-champagne/30">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 group-hover:bg-champagne/20 transition-colors duration-500">
                    <detail.icon className="w-6 h-6 text-champagne" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between mb-3">
                      <h3 className="font-serif text-2xl font-light text-foreground">
                        {detail.title}
                      </h3>
                      {detail.time && (
                        <span className="font-sans text-sm tracking-wider text-champagne">
                          {detail.time}
                        </span>
                      )}
                    </div>
                    <p className="font-serif text-lg text-foreground/80 mb-1">
                      {detail.location}
                    </p>
                    {detail.address && (
                      <p className="font-sans text-sm text-muted-foreground mb-4">
                        {detail.address}
                      </p>
                    )}
                    <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                      {detail.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
