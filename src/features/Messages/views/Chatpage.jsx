import React, { useState } from 'react'
import { patients, chatMessages } from '../../therapists/model/data/mockData'
import { useDashboard } from '../../therapists/context/DashboardContext'
import PageLayout from '../../../components/PageLayout';
import { motion } from 'framer-motion';
function ChatPage() {
  const { selectedPatient } = useDashboard()
  const [selectedChat, setSelectedChat] = useState(selectedPatient || 'p1')

  const currentMessages = chatMessages[selectedChat] || []
  const currentPatient = patients.find((p) => p.id === selectedChat)

  const groupedMessages = currentMessages.reduce((acc, msg) => {
    if (!acc[msg.date]) acc[msg.date] = []
    acc[msg.date].push(msg)
    return acc
  }, {})

  return (
    <PageLayout title="Message">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
    <div className="flex h-[calc(100vh-160px)] bg-card rounded-2xl overflow-hidden shadow-soft md:flex-row flex-col">
      {/* Sidebar */}
      <div className="w-full md:w-[300px] bg-secondary border-r border-border flex flex-col max-md:max-h-[200px]">
        <h2 className="text-lg font-semibold text-primary-dark p-6 border-b border-border">
          Patients
        </h2>

        <div className="flex-1 overflow-y-auto p-3">
          {patients.map((patient) => {
            const isActive = selectedChat === patient.id

            return (
              <div
                key={patient.id}
                onClick={() => setSelectedChat(patient.id)}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer mb-2 transition-all duration-300
                  ${isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}
                `}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center font-semibold shrink-0
                    ${isActive ? 'bg-card text-primary' : 'bg-primary text-primary-foreground'}
                  `}
                >
                  {patient.avatar}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">
                    {patient.name}
                  </div>
                  <div className="text-xs opacity-70 truncate">
                    {chatMessages[patient.id]?.at(-1)?.text || 'No messages'}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Chat Main */}
      <div className="flex-1 flex flex-col bg-card min-h-[400px]">
        {currentPatient ? (
          <>
            {/* Header */}
            <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
              <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                {currentPatient.avatar}
              </div>

              <div className="flex-1">
                <div className="text-base font-semibold text-primary-dark">
                  {currentPatient.name}
                </div>
                <div className="text-xs text-muted-foreground">
                  Online
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {Object.entries(groupedMessages).map(([date, messages]) => (
                <div key={date} className="flex flex-col gap-3">
                  {/* Date divider */}
                  <div className="relative text-center text-xs text-muted-foreground py-2">
                    <span className="relative z-10 bg-card px-3">{date}</span>
                    <span className="absolute left-0 top-1/2 w-[40%] h-px bg-border" />
                    <span className="absolute right-0 top-1/2 w-[40%] h-px bg-border" />
                  </div>

                  {messages.map((msg) => {
                    const isDoctor = msg.sender === 'doctor'

                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col max-w-[70%] animate-fade-up
                          ${isDoctor ? 'self-end items-end' : 'self-start items-start'}
                        `}
                      >
                        <div
                          className={`px-4 py-3 rounded-xl text-sm leading-relaxed
                            ${isDoctor
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-primary-dark'}
                          `}
                        >
                          {msg.text}
                        </div>
                        <div className="text-[11px] text-muted-foreground mt-1 px-1">
                          {msg.time}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="flex gap-3 px-6 py-5 border-t border-border">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 px-4 py-3 text-sm rounded-xl border border-border bg-input focus:outline-none focus:ring-2 focus:ring-ring transition"
              />
              <button className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold transition-all hover:bg-primary-dark hover:-translate-y-0.5">
                Send
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground text-lg">
            Select a patient to start chatting
          </div>
        )}
      </div>
    </div>
    </motion.div>
    </PageLayout>
  )
}

export default ChatPage