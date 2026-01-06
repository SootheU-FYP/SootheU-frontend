import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PageLayout from '../../../components/PageLayout'
import { useAuth } from '../../../context/AuthContext'

function SettingsPage() {
  const { user } = useAuth()

  // Local editable profile state (derived from auth user)
  const [profile, setProfile] = useState({
    name: '',
    avatar: '',
  })

  const [emailNotifications, setEmailNotifications] = useState(true)
  const [smsNotifications, setSmsNotifications] = useState(false)
  const [profileVisibility, setProfileVisibility] = useState('Public')


  function getInitials(name = '') {
  if (!name) return 'U'

  const parts = name.trim().split(/\s+/)

  if (parts.length === 1) {
    return parts[0][0].toUpperCase()
  }

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

  /* Sync profile with logged-in user */
  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || 'User',
        avatar: getInitials(user.name),
      })
    }
  }, [user])

  const handleAvatarEdit = () => {
    const newAvatar = prompt('Enter new avatar emoji:', profile.avatar)
    if (newAvatar) {
      setProfile((prev) => ({ ...prev, avatar: newAvatar }))
    }
  }

  const handleProfileEdit = () => {
    const newName = prompt('Enter new name:', profile.name)
    if (newName) {
      setProfile((prev) => ({ ...prev, name: newName }))
    }
  }

  return (
    <PageLayout title="Settings">
      <motion.div
        className="w-full max-w-[800px] glass-card rounded-3xl p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex flex-col gap-6">

          {/* ================= Account Settings ================= */}
          <motion.section initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            <h3 className="mb-4 text-xl font-semibold">Account Settings</h3>

            <div className="rounded-2xl bg-card p-6 shadow-soft">
              <div className="flex flex-col items-center gap-6 md:flex-row md:text-left text-center">

                {/* Avatar */}
                <div
                  onClick={handleAvatarEdit}
                  className="relative flex h-[100px] w-[100px] cursor-pointer items-center justify-center rounded-2xl bg-primary text-4xl font-semibold text-white"
                >
                  {profile.avatar}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-primary-dark text-sm"
                  >
                    ✏️
                  </motion.button>
                </div>

                {/* Profile Info */}
                <div className="flex-1">
                  <div className="mb-3 text-2xl font-semibold">
                    {profile.name}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-xl bg-primary px-6 py-2 font-semibold text-white hover:bg-primary-dark"
                    onClick={handleProfileEdit}
                  >
                    Edit Profile
                  </motion.button>
                </div>

              </div>
            </div>
          </motion.section>

          {/* ================= Notification Settings ================= */}
          <motion.section initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            <h3 className="mb-4 text-xl font-semibold">Notification Settings</h3>

            <div className="rounded-2xl bg-card p-6 shadow-soft">
              <SettingToggle
                label="Email Notifications"
                desc="Receive email updates about appointments"
                checked={emailNotifications}
                onChange={() => setEmailNotifications(!emailNotifications)}
              />
              <SettingToggle
                label="SMS Notifications"
                desc="Receive SMS for urgent updates"
                checked={smsNotifications}
                onChange={() => setSmsNotifications(!smsNotifications)}
              />
            </div>
          </motion.section>

          {/* ================= Privacy Settings ================= */}
          <motion.section initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            <h3 className="mb-4 text-xl font-semibold">Privacy Settings</h3>

            <div className="rounded-2xl bg-card p-6 shadow-soft">
              <div className="flex items-center justify-between gap-4 border-b py-5">
                <div>
                  <div className="font-semibold text-primary">Profile Visibility</div>
                  <div className="text-sm text-muted-foreground">
                    Control who can see your profile
                  </div>
                </div>

                <select
                  value={profileVisibility}
                  onChange={(e) => setProfileVisibility(e.target.value)}
                  className="rounded-xl border-2 px-4 py-2 text-sm"
                >
                  <option>Public</option>
                  <option>Private</option>
                </select>
              </div>
            </div>
          </motion.section>

        </div>
      </motion.div>
    </PageLayout>
  )
}

/* ================= Toggle ================= */
function SettingToggle({ label, desc, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b py-5 last:border-none">
      <div>
        <div className="font-semibold text-primary">{label}</div>
        <div className="text-sm text-muted-foreground">{desc}</div>
      </div>

      <label className="relative inline-flex cursor-pointer items-center">
        <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
        <div className="h-7 w-[52px] rounded-full bg-muted peer-checked:bg-primary" />
        <div className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white peer-checked:translate-x-6 transition" />
      </label>
    </div>
  )
}

export default SettingsPage
