import { useEffect, useState } from "react"
import { getMyProfile } from "../api/profile.api"
import { motion } from "framer-motion"

const Profile = () => {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    const res = await getMyProfile()
    setProfile(res.data)
  }

  if (!profile) return null

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">My Profile</h1>
        <p className="text-sm text-cyber-muted mt-1">Account information & personal details</p>
      </div>

      <div className="bg-cyber-card border border-white/10 rounded-2xl p-6 sm:p-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
          <ProfileRow label="Full Name" value={profile.full_name} />
          <ProfileRow label="Email" value={profile.email} />
          <ProfileRow label="Phone" value={profile.phone || "Not provided"} />
          <ProfileRow label="Organization" value={profile.organization || "Not provided"} />
          <ProfileRow label="Address" value={profile.address || "Not provided"} />
          <ProfileRow label="Role" value={profile.role} />
        </div>

        <div className="mt-8 pt-4 border-t border-white/10">
          <ProfileRow label="Account Created" value={new Date(profile.created_at).toLocaleString()} />
        </div>

      </div>
    </motion.div>
  )
}

const ProfileRow = ({ label, value }) => (
  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6">
    <span className="text-xs uppercase tracking-wide text-cyber-muted">{label}</span>
    <span className="text-sm font-medium break-all text-right sm:text-left">{value}</span>
  </div>
)

export default Profile
