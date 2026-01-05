import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { toast } from "react-hot-toast"

const CaseCard = ({ caseData }) => {
  const navigate = useNavigate()

  return (
    <motion.div
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => navigate(`/cases/${caseData.case_id}`)}
      className="cursor-pointer bg-cyber-card border border-white/15 rounded-xl sm:rounded-2xl p-5 sm:p-6 relative overflow-hidden transition-all shadow-lg shadow-black/40 hover:border-cyber-primary hover:shadow-cyber-primary/30">
      <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/15 to-transparent opacity-0 hover:opacity-100 transition" />

      <h3 className="text-base sm:text-lg font-semibold text-white mb-2 relative z-10 line-clamp-1">
        {caseData.case_title}
      </h3>

      <p className="text-xs sm:text-sm text-cyber-muted line-clamp-3 relative z-10">
        {caseData.case_description || "No description provided."}
      </p>

      <div className="mt-4 sm:mt-5 flex justify-between items-center relative z-10">
        <span className="text-[10px] sm:text-xs text-cyber-muted">
          {new Date(caseData.created_at).toLocaleDateString()}
        </span>

        <span className="text-[10px] sm:text-xs px-3 py-1 rounded-full bg-cyber-primary/25 text-cyber-primary">
          Open →
        </span>
      </div>
    </motion.div>
  )
}

export default CaseCard
