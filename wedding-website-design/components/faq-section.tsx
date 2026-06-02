"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Posso portare i bambini?",
    answer:
      "Saremmo felici di accogliere i vostri bambini! Vi preghiamo di indicare il numero di bambini nel modulo RSVP così da poter organizzare tutto al meglio per loro.",
  },
  {
    question: "È previsto un parcheggio?",
    answer:
      "Sì, la villa dispone di un ampio parcheggio riservato agli ospiti. In alternativa, è disponibile un servizio navetta gratuito dalla stazione di Santa Margherita Ligure.",
  },
  {
    question: "Dove posso soggiornare?",
    answer:
      "Abbiamo riservato un blocco di camere presso il Belmond Hotel Splendido e l'Hotel Piccolo Portofino a tariffe convenzionate. Contattateci per il codice di prenotazione o visitate la sezione alloggi sul sito.",
  },
  {
    question: "Qual è il dress code esatto?",
    answer:
      "Il dress code è Black Tie Optional. Per gli uomini: smoking o abito scuro. Per le donne: abito lungo o cocktail elegante. Vi suggeriamo colori chiari e naturali, evitando il bianco puro riservato alla sposa.",
  },
  {
    question: "Posso scattare foto durante la cerimonia?",
    answer:
      "Vi chiediamo gentilmente di non utilizzare telefoni o fotocamere durante la cerimonia. Avremo fotografi e videomaker professionisti che immortaleranno ogni momento. Potrete scattare tutte le foto che desiderate durante il ricevimento!",
  },
  {
    question: "Come funziona la lista nozze?",
    answer:
      "Più che regali tradizionali, apprezzeremmo un contributo per il nostro viaggio di nozze alle Maldive. Trovate tutti i dettagli nella sezione dedicata del sito.",
  },
  {
    question: "Ci sono restrizioni alimentari di cui tenere conto?",
    answer:
      "Il nostro catering è in grado di soddisfare qualsiasi esigenza alimentare. Vi preghiamo di indicare allergie o preferenze alimentari nel modulo RSVP e provvederemo a un menu personalizzato.",
  },
  {
    question: "A che ora termina l'evento?",
    answer:
      "La festa continuerà fino a tarda notte! Per chi volesse ritirarsi prima, il servizio navetta sarà disponibile dalle 23:00 ogni 30 minuti.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-32 bg-secondary/30">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-champagne mb-4">
            Domande
          </p>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-foreground">
            Frequenti
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border px-6 data-[state=open]:border-champagne/30"
              >
                <AccordionTrigger className="font-serif text-lg text-left text-foreground hover:text-champagne hover:no-underline py-6 [&[data-state=open]]:text-champagne">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-sans text-base text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
