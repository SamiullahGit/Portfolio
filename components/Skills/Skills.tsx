'use client'

import { motion } from 'framer-motion'
import { Terminal, Database, Brain, Cpu, Sparkles, TrendingUp, Bot, Smartphone, Globe, Zap, FileCode, Layers, Server, Coffee, Code2 } from 'lucide-react'

const Skills = () => {
  const languages = [
    { name: 'JavaScript', level: 95, icon: FileCode, color: 'from-yellow-400 to-yellow-600' },
    { name: 'HTML/CSS', level: 98, icon: Layers, color: 'from-orange-500 to-red-600' },
    { name: 'Node.js', level: 85, icon: Server, color: 'from-green-500 to-emerald-600' },
    { name: 'Python', level: 88, icon: Code2, color: 'from-yellow-500 to-green-500' },
    { name: 'Java', level: 85, icon: Coffee, color: 'from-red-500 to-orange-500' },
    { name: 'C++', level: 90, icon: Cpu, color: 'from-blue-500 to-blue-600' },
  ]

  const technologies = [
    { name: 'AI Agent', icon: Bot, color: 'from-purple-600 to-indigo-600' },
    { name: 'App Development', icon: Smartphone, color: 'from-green-600 to-emerald-600' },
    { name: 'Web Development', icon: Globe, color: 'from-orange-600 to-red-600' },
    { name: 'Automation', icon: Zap, color: 'from-cyan-600 to-blue-600' },
  ]

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-6 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-xl shadow-blue-900/20 transition-transform duration-500 hover:scale-110 shrink-0">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">
              Technical <span className="gradient-text">Skills</span>
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mt-4">
            Mastering the tools and technologies that power innovative solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Programming Languages */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <Sparkles className="w-5 h-5 mr-2 text-yellow-400" />
              Programming Languages
            </h3>
            
            <div className="space-y-6">
              {languages.map((language, index) => (
                <motion.div
                  key={language.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br ${language.color} shadow-lg shadow-black/10 group-hover:scale-110 transition-transform`}>
                        <language.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-bold text-lg">{language.name}</span>
                    </div>
                    <span className="text-sm text-gray-400">{language.level}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${language.level}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: 'easeOut' }}
                      className={`h-full rounded-full bg-gradient-to-r ${language.color} relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Technologies & Tools */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:pt-12"
          >
            <h3 className="text-2xl font-bold mb-8 text-center">Technologies & Expertise</h3>
            
            <div className="grid grid-cols-2 gap-4">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="p-6 rounded-3xl glass-effect border border-white/5 hover:border-white/10 transition-all card-hover group"
                >
                  <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center bg-gradient-to-br ${tech.color} shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                    <tech.icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white tracking-tight">{tech.name}</h4>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Skills