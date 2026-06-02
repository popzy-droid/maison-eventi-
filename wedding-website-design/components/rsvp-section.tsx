"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function RSVPSection() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <section id="rsvp" className="py-32 bg-background">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-sage/20 flex items-center justify-center">
              <Check className="w-10 h-10 text-sage" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-4">
              Grazie!
            </h2>
            <p className="font-sans text-lg text-muted-foreground">
              La tua conferma è stata ricevuta. Non vediamo l&apos;ora di celebrare
              questo giorno speciale insieme a te!
            </p>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="rsvp" className="py-32 bg-background">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-champagne mb-4">
            Conferma la Tua
          </p>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-foreground mb-6">
            Presenza
          </h2>
          <p className="font-sans text-base text-muted-foreground max-w-lg mx-auto">
            Vi preghiamo di confermare la vostra presenza entro il 14 Giugno 2026.
            Non vediamo l&apos;ora di avervi con noi!
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-card border border-border p-8 md:p-12 space-y-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="font-sans text-xs tracking-[0.15em] uppercase text-foreground/70">
                Nome *
              </Label>
              <Input
                id="firstName"
                name="firstName"
                required
                className="border-border bg-background rounded-none h-12 font-sans focus:border-champagne"
                placeholder="Il tuo nome"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="font-sans text-xs tracking-[0.15em] uppercase text-foreground/70">
                Cognome *
              </Label>
              <Input
                id="lastName"
                name="lastName"
                required
                className="border-border bg-background rounded-none h-12 font-sans focus:border-champagne"
                placeholder="Il tuo cognome"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="font-sans text-xs tracking-[0.15em] uppercase text-foreground/70">
                Email *
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                className="border-border bg-background rounded-none h-12 font-sans focus:border-champagne"
                placeholder="email@esempio.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="font-sans text-xs tracking-[0.15em] uppercase text-foreground/70">
                Telefono
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                className="border-border bg-background rounded-none h-12 font-sans focus:border-champagne"
                placeholder="+39 123 456 7890"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="attendance" className="font-sans text-xs tracking-[0.15em] uppercase text-foreground/70">
                Parteciperai? *
              </Label>
              <Select name="attendance" required>
                <SelectTrigger className="border-border bg-background rounded-none h-12 font-sans focus:border-champagne">
                  <SelectValue placeholder="Seleziona..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Sì, parteciperò con gioia</SelectItem>
                  <SelectItem value="no">Purtroppo non potrò esserci</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="guests" className="font-sans text-xs tracking-[0.15em] uppercase text-foreground/70">
                Numero Invitati
              </Label>
              <Select name="guests">
                <SelectTrigger className="border-border bg-background rounded-none h-12 font-sans focus:border-champagne">
                  <SelectValue placeholder="Seleziona..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 persona</SelectItem>
                  <SelectItem value="2">2 persone</SelectItem>
                  <SelectItem value="3">3 persone</SelectItem>
                  <SelectItem value="4">4 persone</SelectItem>
                  <SelectItem value="5+">5+ persone</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="dietary" className="font-sans text-xs tracking-[0.15em] uppercase text-foreground/70">
                Preferenze Alimentari
              </Label>
              <Select name="dietary">
                <SelectTrigger className="border-border bg-background rounded-none h-12 font-sans focus:border-champagne">
                  <SelectValue placeholder="Seleziona..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Nessuna preferenza</SelectItem>
                  <SelectItem value="vegetarian">Vegetariano</SelectItem>
                  <SelectItem value="vegan">Vegano</SelectItem>
                  <SelectItem value="gluten-free">Senza glutine</SelectItem>
                  <SelectItem value="other">Altro (specificare sotto)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="allergies" className="font-sans text-xs tracking-[0.15em] uppercase text-foreground/70">
                Allergie
              </Label>
              <Input
                id="allergies"
                name="allergies"
                className="border-border bg-background rounded-none h-12 font-sans focus:border-champagne"
                placeholder="Es. lattosio, frutta secca..."
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="font-sans text-xs tracking-[0.15em] uppercase text-foreground/70">
              Un messaggio per gli sposi
            </Label>
            <Textarea
              id="message"
              name="message"
              rows={4}
              className="border-border bg-background rounded-none font-sans focus:border-champagne resize-none"
              placeholder="Scrivi qui il tuo messaggio..."
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-champagne hover:bg-champagne/90 text-foreground font-sans text-xs tracking-[0.2em] uppercase py-6 rounded-none disabled:opacity-50"
          >
            {isSubmitting ? (
              "Invio in corso..."
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Invia Conferma
              </>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  )
}
