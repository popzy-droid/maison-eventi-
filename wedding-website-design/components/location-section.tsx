"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { MapPin, Navigation, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LocationSection() {
  const googleMapsUrl =
    "https://www.google.com/maps/place/Portofino,+Province+of+Genoa,+Italy"
  const directionsUrl =
    "https://www.google.com/maps/dir//Portofino,+Province+of+Genoa,+Italy"

  return (
    <section id="location" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-champagne mb-4">
            Dove Trovarci
          </p>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-foreground">
            La Location
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/3] overflow-hidden"
          >
            <Image
              src="/images/location.png"
              alt="Villa Acquamarina, Portofino"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-serif text-4xl font-light text-foreground mb-4">
                Villa Acquamarina
              </h3>
              <div className="flex items-start gap-3 text-muted-foreground mb-6">
                <MapPin className="w-5 h-5 text-champagne flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-sans text-base">Via Privata Villa, 1</p>
                  <p className="font-sans text-base">16034 Portofino (GE)</p>
                  <p className="font-sans text-base">Italia</p>
                </div>
              </div>
              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                Immersa nel verde della Riviera Ligure, Villa Acquamarina offre
                una vista mozzafiato sul Golfo del Tigullio. Una location
                esclusiva dove il lusso incontra la natura, perfetta per
                celebrare il nostro giorno speciale.
              </p>
            </div>

            <div className="bg-secondary/50 p-6 space-y-4">
              <h4 className="font-serif text-xl text-foreground">
                Come Raggiungerci
              </h4>
              <ul className="space-y-2 font-sans text-sm text-muted-foreground">
                <li>
                  <strong>In auto:</strong> Autostrada A12, uscita Rapallo
                </li>
                <li>
                  <strong>In treno:</strong> Stazione di Santa Margherita
                  Ligure, poi taxi o bus
                </li>
                <li>
                  <strong>In traghetto:</strong> Da Genova o Santa Margherita
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                className="bg-champagne hover:bg-champagne/90 text-foreground font-sans text-xs tracking-[0.2em] uppercase px-8 py-6 rounded-none"
              >
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="w-4 h-4 mr-2" />
                  Indicazioni
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-foreground/30 text-foreground hover:bg-foreground/5 font-sans text-xs tracking-[0.2em] uppercase px-8 py-6 rounded-none"
              >
                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Apri su Google Maps
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Embedded Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16"
        >
          <div className="relative aspect-[21/9] w-full overflow-hidden border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2858.7714669474397!2d9.207456876512288!3d44.30367210507847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12d4a12e9c8c2b8b%3A0x17e3c38a6f2f8e0!2s16034%20Portofino%2C%20Province%20of%20Genoa%2C%20Italy!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
              title="Location Map"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
