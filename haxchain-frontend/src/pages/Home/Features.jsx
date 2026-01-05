import React from "react"
import { motion } from "framer-motion"
import { ShieldCheck, FileLock, Fingerprint, Activity } from "lucide-react"

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: i => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" } })
}

const FeaturesSection = () => {
  const features = [
    { icon: ShieldCheck, title: "Tamper-Proof Integrity", text: "Cryptographic hashing ensures evidence cannot be altered without detection." },
    { icon: FileLock, title: "Secure Evidence Storage", text: "Encrypted storage with strict access control for sensitive digital files." },
    { icon: Fingerprint, title: "Identity-Based Access", text: "Every action is linked to a verified user identity for accountability." },
    { icon: Activity, title: "Complete Audit Trail", text: "Full timeline of access, downloads, and verification events." }
  ]

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-cyber-bg">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="text-center mb-12 sm:mb-14 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">Core Security Features</h2>
          <p className="text-sm sm:text-base text-cyber-muted max-w-xl sm:max-w-2xl mx-auto">
            Built to protect digital evidence with forensic-grade security, auditability, and trust.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={i}
                custom={i}
                variants={cardVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -8, boxShadow: "0 18px 40px rgba(14,165,233,0.25)" }}
                className="bg-cyber-card border border-white/10 rounded-xl sm:rounded-2xl p-6 sm:p-8 backdrop-blur transition-all duration-300 group"
              >
                <Icon className="text-cyber-primary mb-4 sm:mb-6 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" size={32} />
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">{item.title}</h3>
                <p className="text-xs sm:text-sm text-cyber-muted">{item.text}</p>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default FeaturesSection
