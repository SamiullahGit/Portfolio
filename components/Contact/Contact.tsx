'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Send, MapPin, Clock, MessageSquare, X } from 'lucide-react'
import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'thesami899@gmail.com',
      color: 'from-blue-600 to-indigo-600',
    },
    {
      icon: MessageSquare,
      title: 'Response Time',
      value: 'Within 24 hours',
      color: 'from-purple-600 to-indigo-600',
    },
    {
      icon: Clock,
      title: 'Availability',
      value: 'Open to opportunities',
      color: 'from-green-600 to-emerald-600',
    },
  ]

  const [showModal, setShowModal] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowModal(true)
  }

  const handleEmailSelection = (provider: 'gmail' | 'outlook' | 'yahoo' | 'default') => {
    const subject = encodeURIComponent(`Contact from ${formData.name}`)
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)
    
    let url = ''
    switch (provider) {
      case 'gmail':
        url = `https://mail.google.com/mail/?view=cm&fs=1&to=thesami899@gmail.com&su=${subject}&body=${body}`
        break
      case 'outlook':
        url = `https://outlook.office.com/mail/deeplink/compose?to=thesami899@gmail.com&subject=${subject}&body=${body}`
        break
      case 'yahoo':
        url = `https://compose.mail.yahoo.com/?to=thesami899@gmail.com&subject=${subject}&body=${body}`
        break
      case 'default':
        url = `mailto:thesami899@gmail.com?subject=${subject}&body=${body}`
        break
    }
    
    window.open(url, '_blank')
    setShowModal(false)
  }

  return (
    <>
      <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/5 via-transparent to-purple-900/5" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-6 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-xl shadow-blue-900/20 transition-transform duration-500 hover:scale-110 shrink-0">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">
              Let's <span className="gradient-text">Connect</span>
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mt-4">
            Have a project in mind? Let's collaborate and create something amazing together
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl glass-effect card-hover"
              >
                <div className="flex items-center space-x-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${info.color} shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                    <info.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-0.5">{info.title}</h4>
                    <p className="text-gray-400 font-medium">{info.value}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="p-8 rounded-2xl glass-effect border border-white/5">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Your Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none transition-colors resize-none"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <Send className="w-5 h-5" />
              </motion.button>
            </form>

            {/* Social Links */}
            <div className="mt-8 flex justify-center space-x-4">
              {[
                { name: 'GitHub', url: 'https://github.com/SamiullahGit' },
                { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sami-ullah-658365331?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' },
                { name: 'Twitter', url: '#' }
              ].map((platform) => (
                <motion.a
                  key={platform.name}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 rounded-full glass-effect hover:bg-white/10 transition-all"
                >
                  {platform.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
    <AnimatePresence>
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md p-8 rounded-3xl glass-effect border border-white/10 shadow-2xl"
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-bold mb-6 text-center">
              Choose your <span className="gradient-text">Email Provider</span>
            </h3>

            <div className="grid gap-4">
              {[
                { id: 'gmail', name: 'Gmail', icon: 'M12 13.5l12-7.5v15h-24v-15l12 7.5z', color: 'bg-[#EA4335]' },
                { id: 'outlook', name: 'Outlook', icon: 'M12 1L1 5l11 4 11-4-11-4zm11 10v9a2 2 0 01-2 2H5a2 2 0 01-2-2v-9l9 4 9-4z', color: 'bg-[#0078D4]' },
                { id: 'yahoo', name: 'Yahoo', icon: 'M24 10.6c0 1.2-.4 2.3-1.2 3.2L12 24 1.2 13.8C.4 12.9 0 11.8 0 10.6V2h24v8.6z', color: 'bg-[#6001D2]' },
                { id: 'default', name: 'Other (Default)', icon: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z', color: 'bg-gray-600' }
              ].map((provider) => (
                <button
                  key={provider.id}
                  onClick={() => handleEmailSelection(provider.id as any)}
                  className="group flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all text-left"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${provider.color} shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                      <path d={provider.icon} />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-lg">{provider.name}</div>
                    <div className="text-sm text-gray-400">Open in {provider.name}</div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
    </>
  )
}

export default Contact