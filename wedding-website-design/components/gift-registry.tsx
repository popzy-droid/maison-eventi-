"use client"

import { motion } from "framer-motion"
import { Gift, CreditCard, QrCode, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function GiftRegistry() {
  const handleCopyIban = () => {
    navigator.clipboard.writeText("IT00 X000 0000 0000 0000 0000 000")
  }

  return (
    <section id="regalo" className="py-32 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-champagne mb-4">
            Lista
          </p>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-foreground mb-6">
            Nozze
          </h2>
          <p className="font-sans text-base text-muted-foreground max-w-2xl mx-auto">
            La vostra presenza è il regalo più grande che possiate farci. Se
            tuttavia desiderate contribuire alla nostra luna di miele da sogno,
            ecco come potete farlo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Bank Transfer */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-card border border-border p-10 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
              <CreditCard className="w-7 h-7 text-champagne" />
            </div>
            <h3 className="font-serif text-2xl text-foreground mb-4">
              Bonifico Bancario
            </h3>
            <div className="space-y-3 mb-8 text-left bg-secondary/50 p-6">
              <div>
                <p className="font-sans text-xs tracking-wider uppercase text-muted-foreground">
                  Intestatario
                </p>
                <p className="font-sans text-base text-foreground">
                  Giulia Rossi & Edoardo Bianchi
                </p>
              </div>
              <div>
                <p className="font-sans text-xs tracking-wider uppercase text-muted-foreground">
                  IBAN
                </p>
                <p className="font-mono text-sm text-foreground">
                  IT00 X000 0000 0000 0000 0000 000
                </p>
              </div>
              <div>
                <p className="font-sans text-xs tracking-wider uppercase text-muted-foreground">
                  Banca
                </p>
                <p className="font-sans text-base text-foreground">
                  Banca di Portofino
                </p>
              </div>
              <div>
                <p className="font-sans text-xs tracking-wider uppercase text-muted-foreground">
                  Causale
                </p>
                <p className="font-sans text-base text-foreground">
                  Regalo di nozze - [Il tuo nome]
                </p>
              </div>
            </div>
            <Button
              onClick={handleCopyIban}
              variant="outline"
              className="border-foreground/30 text-foreground hover:bg-foreground/5 font-sans text-xs tracking-[0.2em] uppercase px-8 py-5 rounded-none"
            >
              Copia IBAN
            </Button>
          </motion.div>

          {/* QR Code */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-card border border-border p-10 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
              <QrCode className="w-7 h-7 text-champagne" />
            </div>
            <h3 className="font-serif text-2xl text-foreground mb-4">
              QR Code
            </h3>
            <p className="font-sans text-sm text-muted-foreground mb-8">
              Scansiona il codice QR con la tua app bancaria per un bonifico
              istantaneo.
            </p>
            {/* QR Code Placeholder */}
            <div className="w-48 h-48 mx-auto bg-foreground flex items-center justify-center mb-6">
              <div className="w-44 h-44 bg-background flex items-center justify-center">
                <div className="grid grid-cols-5 gap-1 p-2">
                  {[1,1,1,1,1,1,0,1,0,1,1,0,0,0,1,1,0,1,0,1,1,1,1,1,1].map((v, i) => (
                    <div
                      key={i}
                      className={`w-6 h-6 ${
                        v === 1 ? "bg-foreground" : "bg-background"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="font-sans text-xs text-muted-foreground">
              Inquadra con la fotocamera
            </p>
          </motion.div>
        </div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 bg-secondary/50 p-8 md:p-12 text-center"
        >
          <Gift className="w-8 h-8 mx-auto mb-4 text-champagne" />
          <p className="font-serif text-xl md:text-2xl text-foreground italic leading-relaxed max-w-2xl mx-auto">
            &ldquo;Il vostro amore e la vostra presenza sono il dono più prezioso.
            Ogni contributo ci aiuterà a realizzare il sogno della nostra luna di
            miele alle Maldive.&rdquo;
          </p>
          <div className="flex items-center justify-center gap-2 mt-6">
            <Heart className="w-4 h-4 text-champagne" />
            <p className="font-sans text-sm text-muted-foreground">
              Con amore, Giulia & Edoardo
            </p>
            <Heart className="w-4 h-4 text-champagne" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
