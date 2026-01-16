'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Rocket, ClipboardCheck, Brain, Eye, Activity } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'Employee Attendance System',
      description: 'Enterprise-grade attendance automation system with real-time tracking and analytics',
      icon: ClipboardCheck,
      color: 'from-blue-600 to-indigo-600',
      features: ['Automated Tracking', 'Real-time Analytics', 'Enterprise Scale'],
    },
    {
      title: 'LMS AI Agent',
      description: 'AI-powered assistant for learning management platforms with intelligent tutoring',
      icon: Brain,
      color: 'from-purple-600 to-indigo-600',
      features: ['AI Tutoring', 'Smart Recommendations', 'Natural Language'],
    },
    {
      title: 'COVID-19 Spread Simulator',
      description: 'Simulation-based disease spread modeling system with predictive analytics',
      icon: Activity,
      color: 'from-green-600 to-emerald-600',
      features: ['Predictive Modeling', 'Data Visualization', 'Simulation Engine'],
    },
    {
      title: 'Bottle Defect Detection',
      description: 'Computer-vision-based quality control solution for manufacturing',
      icon: Eye,
      color: 'from-orange-600 to-red-600',
      features: ['Computer Vision', 'Quality Control', 'Real-time Detection'],
    },
  ]

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-900/5 to-black" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-6 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-xl shadow-blue-900/20 transition-transform duration-500 hover:scale-110 shrink-0">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mt-4">
            Innovative solutions that demonstrate technical excellence and creative problem-solving
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-10 rounded-3xl blur-xl group-hover:opacity-20 transition-opacity`} />
              
              <div className="relative p-8 rounded-2xl glass-effect border border-white/5 hover:border-white/10 transition-all card-hover overflow-hidden">
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${project.color} shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                      <project.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex space-x-2">
                      <a href="#" className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                        <Github className="w-5 h-5" />
                      </a>
                      <a href="#" className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-300 mb-6">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1 text-sm rounded-full bg-white/5 text-gray-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Hover Effect Line */}
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects