import React from "react"
import { motion } from "framer-motion"
import { Upload, Lock, ShieldCheck, Share2, FileText } from "lucide-react"

const steps = [
  { icon: Upload, title: "Upload Evidence", desc: "Securely upload digital evidence files into the system." },
  { icon: Lock, title: "Hash & Seal", desc: "Cryptographic hash is generated to lock file integrity." },
  { icon: ShieldCheck, title: "Audit Every Action", desc: "Every access and activity is immutably logged." },
  { icon: Share2, title: "Controlled Sharing", desc: "Evidence is shared only with authorized roles." },
  { icon: FileText, title: "Court-Ready Reports", desc: "Generate legally compliant audit & integrity reports." }
]

const WorkflowSection = () => {
  return (
    <section className="relative py-16 sm:py-24 lg:py-32 bg-cyber-bg overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">

        <div className="text-center mb-12 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">Chain of Custody Workflow</h2>
          <p className="text-sm sm:text-base text-cyber-muted max-w-xl sm:max-w-2xl mx-auto">
            Every step is designed to preserve trust, integrity, and legal validity of digital evidence.
          </p>
        </div>

        <div className="relative">

          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-cyber-primary/0 via-cyber-primary to-cyber-primary/0"></div>

          <div className="space-y-12 sm:space-y-16 lg:space-y-24">
            {steps.map((step, i) => {
              const Icon = step.icon
              const isLeft = i % 2 === 0

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center"
                >
                  <div className={`px-0 sm:px-6 ${isLeft ? "block" : "hidden md:block"}`}>
                    {isLeft && (
                      <div className="bg-cyber-card border border-white/10 rounded-xl sm:rounded-2xl p-5 sm:p-8 text-left md:text-right hover:shadow-[0_20px_40px_rgba(14,165,233,0.25)] transition">
                        <Icon className="text-cyber-primary mb-3 sm:mb-4 md:ml-auto" size={28} />
                        <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">{step.title}</h3>
                        <p className="text-xs sm:text-sm text-cyber-muted">{step.desc}</p>
                      </div>
                    )}
                  </div>

                  <div className={`px-0 sm:px-6 ${!isLeft ? "block" : "hidden md:block"}`}>
                    {!isLeft && (
                      <div className="bg-cyber-card border border-white/10 rounded-xl sm:rounded-2xl p-5 sm:p-8 text-left hover:shadow-[0_20px_40px_rgba(14,165,233,0.25)] transition">
                        <Icon className="text-cyber-primary mb-3 sm:mb-4" size={28} />
                        <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">{step.title}</h3>
                        <p className="text-xs sm:text-sm text-cyber-muted">{step.desc}</p>
                      </div>
                    )}
                  </div>

                  <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyber-primary shadow-[0_0_16px_rgba(14,165,233,0.8)]"></div>

                </motion.div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}

export default WorkflowSection
