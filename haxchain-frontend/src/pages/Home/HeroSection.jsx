import React, { useEffect, useState } from "react"
import main1 from "../../assets/main1.png"
import main2 from "../../assets/main2.png"
import main3 from "../../assets/main3.jpg"

const HeroSection = () => {
  const [current, setCurrent] = useState(0)

  const nextSlide = () => setCurrent(prev => (prev + 1) % 3)
  const prevSlide = () => setCurrent(prev => (prev === 0 ? 2 : prev - 1))

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [current])

  const slides = [
    {
      img: main1,
      title: "Secure Digital Evidence Vault",
      desc: "Tamper-proof storage and cryptographic integrity checks ensure that every digital evidence file remains authentic from submission to court presentation."
    },
    {
      img: main2,
      title: "Identity-Bound Evidence Verification",
      desc: "Every access, modification, and verification is uniquely linked to user identity, creating an immutable chain of custody for forensic investigations."
    },
    {
      img: main3,
      title: "Trusted Evidence Network",
      desc: "A centralized and secure digital ecosystem enabling controlled sharing, auditing, and verification of evidence across institutions and jurisdictions."
    }
  ]

  return (
    <section className="relative h-[80vh] sm:h-[90vh] overflow-hidden">

      <div className="absolute inset-0">
        <img src={slides[current].img} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 h-full flex items-center justify-center text-center">
          <div className="max-w-4xl px-6 sm:px-8">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-4 text-white leading-tight">
              {slides[current].title}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-cyber-muted font-medium">
              {slides[current].desc}
            </p>
          </div>
        </div>
      </div>

      <button onClick={prevSlide} className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 backdrop-blur text-white text-2xl hover:bg-cyber-primary hover:text-cyber-bg transition">
        ‹
      </button>

      <button onClick={nextSlide} className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 backdrop-blur text-white text-2xl hover:bg-cyber-primary hover:text-cyber-bg transition">
        ›
      </button>

      <div className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {[0, 1, 2].map(i => (
          <button key={i} onClick={() => setCurrent(i)} className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition ${current === i ? "bg-cyber-primary scale-110" : "bg-white/30 hover:bg-white/60"}`}></button>
        ))}
      </div>

    </section>
  )
}

export default HeroSection
