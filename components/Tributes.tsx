"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react"
import { PERSON } from "@/lib/data"

export default function Tributes() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % PERSON.tributes.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + PERSON.tributes.length) % PERSON.tributes.length)
  }

  const handleShareMemory = () => {
    const element = document.querySelector("#memory-form")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="tributes" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-amber-600 to-rose-600 dark:from-amber-400 dark:to-rose-400 bg-clip-text text-transparent"
        >
          Tributes
        </motion.h2>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="backdrop-blur-md bg-white/60 dark:bg-white/5 rounded-2xl p-8 md:p-12 border border-white/20 dark:border-white/10 shadow-lg"
            >
              <div className="flex items-start gap-4 mb-6">
                <img
                  src={PERSON.tributes[currentIndex].avatar || "/placeholder.svg"}
                  alt={PERSON.tributes[currentIndex].author}
                  className="w-16 h-16 rounded-full object-cover border-2 border-rose-400"
                />
                <div>
                  <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 leading-relaxed italic mb-4">
                    "{PERSON.tributes[currentIndex].quote}"
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    — {PERSON.tributes[currentIndex].author}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-full bg-white/60 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/20 transition-colors"
              aria-label="Previous tribute"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex gap-2">
              {PERSON.tributes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? "bg-rose-500 w-8" : "bg-slate-300 dark:bg-slate-600"
                  }`}
                  aria-label={`Go to tribute ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-full bg-white/60 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/20 transition-colors"
              aria-label="Next tribute"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button
            onClick={handleShareMemory}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-amber-500 to-rose-500 text-white font-semibold rounded-full hover:shadow-lg hover:scale-105 transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            Share a Memory
          </button>
        </motion.div>
      </div>
    </section>
  )
}
