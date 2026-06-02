"use client"

import { motion } from "framer-motion"
import { Heart, Instagram, Mail } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="py-24 bg-foreground text-background">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Names */}
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light tracking-wide mb-6">
            Giulia{" "}
            <span className="text-champagne italic">&</span>{" "}
            Edoardo
          </h2>

          {/* Date */}
          <p className="font-sans text-sm tracking-[0.4em] uppercase text-background/60 mb-12">
            14 Agosto 2026 • Portofino
          </p>

          {/* Romantic Quote */}
          <div className="max-w-lg mx-auto mb-12">
            <p className="font-serif text-xl md:text-2xl italic text-background/80 leading-relaxed">
              &ldquo;Due anime con un solo pensiero, due cuori che battono come uno.&rdquo;
            </p>
          </div>

          {/* Hashtag */}
          <div className="inline-block bg-background/10 px-8 py-4 mb-12">
            <p className="font-sans text-lg tracking-[0.2em] text-champagne">
              #GiuliaEdoardo2026
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 mb-16">
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-background/30 flex items-center justify-center hover:bg-background/10 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </Link>
            <Link
              href="mailto:giulia.edoardo@wedding.com"
              className="w-12 h-12 rounded-full border border-background/30 flex items-center justify-center hover:bg-background/10 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </Link>
          </div>

          {/* Heart Divider */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-px bg-background/30" />
            <Heart className="w-4 h-4 text-champagne" />
            <div className="w-16 h-px bg-background/30" />
          </div>

          {/* Copyright */}
          <p className="font-sans text-xs tracking-wider text-background/40">
            Con amore, per sempre
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
