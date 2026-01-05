import { useEffect, useState } from "react"
import { getAllCases } from "../../api/case.api"
import CaseCard from "../../components/CaseCard"
import CreateCaseModal from "../../components/CreateCaseModal"
import { motion } from "framer-motion"
import main4 from "../../assets/main4.png"
import main5 from "../../assets/main5.jpg"

const UserDashboard = () => {
  const [cases, setCases] = useState([])
  const [showCreate, setShowCreate] = useState(false)

  const loadCases = async () => {
    const res = await getAllCases()
    setCases(res.data)
  }

  useEffect(() => {
    loadCases()
  }, [])

  return (
    <div className="space-y-12 sm:space-y-14 px-4 sm:px-6 lg:px-0">

      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: "easeOut" }} className="relative rounded-2xl sm:rounded-[2.5rem] overflow-hidden border border-white/10">
        <img src={main4} className="absolute inset-0 w-full h-full object-cover opacity-35 scale-110 sm:scale-105" />
        <motion.div animate={{ opacity: [0.6, 0.8, 0.6] }} transition={{ duration: 6, repeat: Infinity }} className="absolute inset-0 bg-gradient-to-r from-cyber-bg via-cyber-bg/90 to-transparent" />
        <div className="relative z-10 p-6 sm:p-10 md:p-16">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight">
            Digital Evidence <br />
            <span className="text-cyber-primary drop-shadow-[0_0_20px_rgba(0,255,255,0.4)]">Command Center</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-4 sm:mt-6 max-w-xl md:max-w-2xl text-cyber-muted text-sm sm:text-base md:text-lg">
            Securely manage forensic cases, validate digital evidence, and maintain an immutable audit trail.
          </motion.p>
          <motion.button whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(0,255,255,0.6)" }} whileTap={{ scale: 0.95 }} onClick={() => setShowCreate(true)} className="mt-6 sm:mt-10 px-7 sm:px-9 py-2.5 sm:py-3 rounded-full bg-cyber-primary text-cyber-bg font-bold tracking-wide text-sm sm:text-base">
            + Create New Case
          </motion.button>
        </div>
      </motion.div>

      <motion.div initial="hidden" animate="visible" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
        {[{ label: "Total Cases", value: cases.length }, { label: "Evidence Security", value: "Blockchain-Grade" }, { label: "Audit Integrity", value: "100% Traceable" }].map((item, i) => (
          <motion.div key={i} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="relative bg-cyber-card border border-white/10 rounded-xl sm:rounded-2xl p-5 sm:p-6">
            <p className="text-xs sm:text-sm text-cyber-muted">{item.label}</p>
            <p className="text-2xl sm:text-3xl font-bold mt-1 sm:mt-2">{item.value}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="relative mt-12 sm:mt-16">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold">Your <span className="text-cyber-primary">Cases</span></h2>
          <span className="text-xs sm:text-sm text-cyber-muted">Total: {cases.length}</span>
        </div>

        {cases.length === 0 ? (
          <div className="text-center text-cyber-muted py-20 sm:py-24">No cases found. Create your first forensic case.</div>
        ) : (
          <motion.div initial="hidden" animate="visible" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.12 } } }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 pb-20 sm:pb-24">
            {cases.map(c => (
              <motion.div key={c.case_id} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
                <CaseCard caseData={c} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <div className="relative h-40 sm:h-52 rounded-2xl sm:rounded-[2rem] overflow-hidden border border-white/10">
        <img src={main5} className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-cyber-bg/70 to-transparent" />
        <div className="relative z-10 flex items-end justify-center h-full p-5 sm:p-7">
          <p className="text-xs sm:text-sm text-cyber-muted tracking-wide text-center">HAXCHAIN © Secure Digital Evidence Infrastructure</p>
        </div>
      </div>

      {showCreate && <CreateCaseModal onClose={() => setShowCreate(false)} onSuccess={loadCases} />}
    </div>
  )
}

export default UserDashboard
