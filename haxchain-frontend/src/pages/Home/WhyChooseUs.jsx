import React from "react"
import { motion } from "framer-motion"

const WhyChooseUs = () => {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-cyber-bg to-black">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">Why Choose HAXCHAIN</h2>
          <p className="text-sm sm:text-base text-cyber-muted mb-5 sm:mb-6">
            Traditional file storage systems fail to provide trust, traceability, and legal-grade integrity.
            HAXCHAIN is built specifically for cyber forensics, investigations, and digital evidence management.
          </p>

          <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base">
            <li className="flex items-start gap-3"><span className="text-cyber-primary">✔</span> Legally defensible chain-of-custody records</li>
            <li className="flex items-start gap-3"><span className="text-cyber-primary">✔</span> Designed for courts, law enforcement, and enterprises</li>
            <li className="flex items-start gap-3"><span className="text-cyber-primary">✔</span> Scalable architecture for large evidence volumes</li>
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4 sm:gap-6">
          {["100% Integrity", "24/7 Audits", "Zero Tampering", "Enterprise Trusted"].map((item, i) => (
            <motion.div key={i} whileHover={{ y: -6 }} className="bg-cyber-card border border-white/10 rounded-lg sm:rounded-xl p-4 sm:p-6 text-center transition hover:shadow-[0_16px_32px_rgba(14,165,233,0.25)]">
              <h3 className="text-2xl sm:text-3xl font-bold text-cyber-primary mb-1 sm:mb-2">{item.split(" ")[0]}</h3>
              <p className="text-xs sm:text-sm text-cyber-muted">{item.split(" ").slice(1).join(" ")}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default WhyChooseUs
