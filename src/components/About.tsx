import React from 'react'
import { ExternalLink, FileText, BarChart3, Shield, Users, Globe } from 'lucide-react'
import { motion } from 'framer-motion'

const About: React.FC = () => {
  console.log('About component rendered')

  const features = [
    {
      icon: FileText,
      title: 'VGM Report Processing',
      description: 'Extract machine performance data from Montana DOJ VGM quarterly reports by model and manufacturer'
    },
    {
      icon: BarChart3,
      title: 'Machine Analytics',
      description: 'Compare daily income performance, machine counts, and trends across different VGM models'
    },
    {
      icon: Shield,
      title: 'Data Privacy',
      description: 'All processing happens locally in your browser - no data is sent to external servers'
    },
    {
      icon: Users,
      title: 'Industry Insights',
      description: 'Free tool for operators, researchers, and regulators to analyze VGM performance patterns'
    }
  ]

  const resources = [
    {
      title: 'Montana DOJ Gambling Control Division',
      description: 'Official source for gambling statistics and reports',
      url: 'https://dojmt.gov/gaming/',
      external: true
    },
    {
      title: 'Statistics & Reports',
      description: 'Current and historical quarterly gambling reports',
      url: 'https://dojmt.gov/gaming/statistics-reports',
      external: true
    },
    {
      title: 'Gaming Laws & Rules',
      description: 'Montana gambling regulations and legal framework',
      url: 'https://dojmt.gov/gaming/laws-rules/',
      external: true
    }
  ]

  return (
    <section id="about" className="section-padding bg-slate-800/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="gradient-text">This Tool</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            A specialized analysis platform for Montana Video Gaming Machine (VGM) 
            performance reports, providing detailed insights into machine models, 
            manufacturers, and daily income patterns across quarters.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8"
            >
              <feature.icon className="w-12 h-12 text-gold-400 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-300 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Data Source Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass-card p-8 mb-16"
        >
          <div className="flex items-center mb-6">
            <Globe className="w-8 h-8 text-gold-400 mr-3" />
            <h3 className="text-2xl font-bold text-white">Data Sources</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resources.map((resource) => (
              <div key={resource.title} className="border border-slate-600 rounded-lg p-6 hover:border-gold-400/50 transition-colors">
                <h4 className="text-lg font-semibold text-white mb-2">
                  {resource.title}
                </h4>
                <p className="text-slate-300 text-sm mb-4">
                  {resource.description}
                </p>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-gold-400 hover:text-gold-300 transition-colors text-sm font-medium"
                >
                  Visit Site
                  <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Technical Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="glass-card p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              How It Works
            </h3>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div>
                <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center text-slate-900 font-bold text-xl mb-4 mx-auto md:mx-0">
                  1
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Upload Reports</h4>
                <p className="text-slate-300 text-sm">
                  Upload PDF reports from the Montana DOJ website. The tool supports 
                  multiple files and provides real-time processing status.
                </p>
              </div>
              
              <div>
                <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center text-slate-900 font-bold text-xl mb-4 mx-auto md:mx-0">
                  2
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Extract Data</h4>
                <p className="text-slate-300 text-sm">
                  Advanced PDF parsing extracts gambling revenue, tax data, location 
                  information, and category breakdowns from the reports.
                </p>
              </div>
              
              <div>
                <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center text-slate-900 font-bold text-xl mb-4 mx-auto md:mx-0">
                  3
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Analyze & Visualize</h4>
                <p className="text-slate-300 text-sm">
                  Interactive charts show trends over time, compare categories, 
                  and highlight geographic distribution of gambling activity.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-slate-700">
          <p className="text-slate-400 text-sm">
            Built with React, TypeScript, and modern web technologies. 
            Data sourced from Montana Department of Justice Gambling Control Division.
          </p>
          <p className="text-slate-500 text-xs mt-2">
            This is an independent analysis tool and is not affiliated with the Montana DOJ.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About