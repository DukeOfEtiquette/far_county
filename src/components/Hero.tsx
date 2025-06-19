import React from 'react'
import { TrendingUp, FileText, BarChart3, ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'

const Hero: React.FC = () => {
  console.log('Hero component rendered')

  const scrollToUpload = () => {
    console.log('Scrolling to upload section')
    const element = document.querySelector('#upload')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const features = [
    {
      icon: FileText,
      title: 'VGM Analysis',
      description: 'Analyze machine performance by model and manufacturer'
    },
    {
      icon: TrendingUp,
      title: 'Income Tracking',
      description: 'Track average daily income and performance trends'
    },
    {
      icon: BarChart3,
      title: 'Performance Insights',
      description: 'Compare machine models and identify top performers'
    }
  ]

  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-padding pt-24">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">Montana </span>
            <span className="gradient-text">Gaming</span>
            <span className="text-white"> Analytics</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed">
            Analyze Video Gaming Machine (VGM) performance data from
            <br className="hidden md:block" />
            Montana DOJ Gambling Control Division quarterly reports
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={scrollToUpload}
              className="px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-semibold rounded-lg hover:from-gold-400 hover:to-gold-500 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Upload VGM Report
            </button>
            <a
              href="https://dojmt.gov/gaming/statistics-reports"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-gold-500 text-gold-400 font-semibold rounded-lg hover:bg-gold-500 hover:text-slate-900 transition-all duration-200"
            >
              View DOJ Reports
            </a>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass-card p-6 hover:scale-105 transition-transform duration-200"
              >
                <feature.icon className="w-12 h-12 text-gold-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-slate-400"
          >
            <ArrowDown className="w-6 h-6 mx-auto" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero