"use client"

import { motion } from "framer-motion"
import { Heart, Plane, Sparkles, Calendar } from "lucide-react"

const storyMilestones = [
  {
    icon: Heart,
    date: "Giugno 2019",
    title: "Primo Incontro",
    description:
      "Un aperitivo sulla terrazza di un amico comune a Milano. Uno sguardo, un sorriso, e abbiamo capito che qualcosa di speciale stava nascendo.",
  },
  {
    icon: Plane,
    date: "Settembre 2020",
    title: "Primo Viaggio",
    description:
      "Una settimana magica sulla Costa Amalfitana. Tra limoni profumati e tramonti sul mare, abbiamo costruito i nostri primi ricordi indimenticabili.",
  },
  {
    icon: Sparkles,
    date: "Dicembre 2024",
    title: "La Proposta",
    description:
      "Sotto le stelle di Portofino, con l'anello della nonna di Edoardo, la domanda più importante è arrivata. La risposta? Un sì pieno di lacrime di gioia.",
  },
  {
    icon: Calendar,
    date: "Agosto 2026",
    title: "Il Matrimonio",
    description:
      "Il giorno in cui prometteremo di amarci per sempre, circondati dalle persone più importanti della nostra vita, nella magica cornice della Riviera Ligure.",
  },
]

export function OurStory() {
  return (
    <section id="storia" className="py-32 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-champagne mb-4">
            La Nostra
          </p>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-foreground">
            Storia d&apos;Amore
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden lg:block" />

          {/* Milestones */}
          <div className="space-y-16 lg:space-y-24">
            {storyMilestones.map((milestone, index) => (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`flex-1 text-center lg:text-${
                    index % 2 === 0 ? "right" : "left"
                  }`}
                >
                  <div
                    className={`max-w-md ${
                      index % 2 === 0 ? "lg:ml-auto" : "lg:mr-auto"
                    }`}
                  >
                    <p className="font-sans text-xs tracking-[0.3em] uppercase text-champagne mb-3">
                      {milestone.date}
                    </p>
                    <h3 className="font-serif text-3xl md:text-4xl font-light text-foreground mb-4">
                      {milestone.title}
                    </h3>
                    <p className="font-sans text-base leading-relaxed text-muted-foreground">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Icon */}
                <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-background border border-champagne/30 shadow-lg">
                  <milestone.icon className="w-6 h-6 text-champagne" />
                </div>

                {/* Spacer for alignment */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
