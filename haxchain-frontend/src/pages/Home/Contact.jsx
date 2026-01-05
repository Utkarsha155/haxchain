import React from "react"

const Contact = () => {
  return (
    <section className="relative py-16 sm:py-24 lg:py-32 bg-gradient-to-b from-black to-cyber-bg">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 text-center">

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
          Ready to Secure Digital Evidence?
        </h2>

        <p className="text-sm sm:text-base text-cyber-muted max-w-xl sm:max-w-2xl mx-auto mb-8 sm:mb-12">
          Whether you're a law enforcement agency, enterprise, or forensic team — HAXCHAIN helps you preserve trust.
        </p>

        <div className="bg-cyber-card border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 backdrop-blur shadow-lg">
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            <input placeholder="Full Name" className="bg-transparent border border-white/10 rounded-md px-4 py-3 outline-none focus:border-cyber-primary transition" />
            <input placeholder="Email Address" className="bg-transparent border border-white/10 rounded-md px-4 py-3 outline-none focus:border-cyber-primary transition" />
            <input placeholder="Organization" className="bg-transparent border border-white/10 rounded-md px-4 py-3 outline-none focus:border-cyber-primary transition sm:col-span-2" />
            <textarea placeholder="Your Message" rows="4" className="bg-transparent border border-white/10 rounded-md px-4 py-3 outline-none focus:border-cyber-primary transition sm:col-span-2"></textarea>

            <button className="sm:col-span-2 px-6 py-3 rounded-md bg-cyber-primary text-cyber-bg font-medium hover:opacity-90 transition">
              Send Secure Message
            </button>
          </form>
        </div>

      </div>
    </section>
  )
}

export default Contact
