"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { PERSON } from "@/lib/data"

export default function Legacy() {
  return (
    <section id="legacy" className="py-24 px-4 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-amber-600 to-rose-600 dark:from-amber-400 dark:to-rose-400 bg-clip-text text-transparent"
        >
          Legacy & Work
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {PERSON.legacy.map((work, index) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group backdrop-blur-md bg-white/80 dark:bg-white/5 rounded-2xl p-6 border border-white/20 dark:border-white/10 shadow-lg hover:shadow-2xl hover:border-rose-300 dark:hover:border-rose-500/50 transition-all"
            >
              <div className="aspect-video bg-gradient-to-br from-amber-200 to-rose-300 dark:from-amber-900 dark:to-rose-900 rounded-xl mb-4" />
              <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{work.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">{work.description}</p>
              <a
                href={work.href}
                className="inline-flex items-center gap-2 text-rose-600 dark:text-rose-400 hover:gap-3 transition-all font-medium"
              >
                Learn more <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="#"
            className="inline-block px-8 py-3 bg-gradient-to-r from-amber-500 to-rose-500 text-white font-semibold rounded-full hover:shadow-lg hover:scale-105 transition-all"
          >
            View All Works
          </a>
        </motion.div>
      </div>
    </section>
  )
}
