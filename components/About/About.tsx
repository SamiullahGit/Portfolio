'use client'

import { motion } from 'framer-motion'
import { User, Target, Rocket, Heart } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: Target,
      title: 'Mission',
      description: 'To create impactful solutions that solve real-world problems through innovative technology.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Rocket,
      title: 'Approach',
      description: 'Combining cutting-edge technology with user-centric design to deliver exceptional results.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Driven by the love for creating technology that makes a positive difference in people\'s lives.',
      color: 'from-red-500 to-orange-500',
    },
  ]

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-white/5 bg-grid-16" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-6 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-xl shadow-blue-900/20 transition-transform duration-500 hover:scale-110 shrink-0">
              <User className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.3)]">
              Introduction
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mt-4">
            Architecting the future through sophisticated code and innovative AI systems
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-8">
              <h3 className="text-4xl md:text-5xl font-bold">
                Redefining the <span className="gradient-text">Modern World</span>
              </h3>
              
              <div className="space-y-4">
                <p className="text-gray-300 text-lg leading-relaxed">
                  I'm Sami Ullah, a Computer Science Student obsessed with the convergence of 
                  AI and scalable systems. I don't just write code; I build the engines 
                  that power tomorrow's digital landscapes.
                </p>

                <p className="text-gray-300 text-lg leading-relaxed">
                  From high-performance backend architectures to intuitive AI agents, 
                  my mission is to push the boundaries of what's possible in the 
                  modern technological era.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { value: 'Active', label: 'Tech Enthusiast', color: 'from-blue-600 to-indigo-600' },
              { value: '10+', label: 'Projects Completed', color: 'from-purple-600 to-pink-600' },
              { value: '100%', label: 'Client Satisfaction', color: 'from-green-600 to-emerald-600' },
              { value: '∞', label: 'Passion Level', color: 'from-orange-600 to-red-600' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.3 }}
                className="relative p-8 rounded-3xl glass-effect border border-white/5 card-hover group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity rounded-3xl`} />
                <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Features Row */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative p-8 rounded-3xl glass-effect border border-white/5 hover:border-white/10 transition-all card-hover overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
              <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center bg-gradient-to-br ${feature.color} shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-xl font-bold mb-3 text-white">{feature.title}</h4>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About