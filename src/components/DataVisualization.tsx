import React, { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { TrendingUp, DollarSign, Settings, BarChart3, Zap, TrendingDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { useReportData } from './ReportUploader'

// Colors for charts

const COLORS = ['#fbbf24', '#f59e0b', '#d97706', '#b45309', '#92400e']

const DataVisualization: React.FC = () => {
  const [activeTab, setActiveTab] = useState('machines')
  const { reports, analytics } = useReportData()
  
  console.log('DataVisualization component rendered, activeTab:', activeTab)
  console.log('Available reports:', reports.length, 'Analytics:', analytics.length)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
  }

  const tabs = [
    { id: 'machines', label: 'Machine Performance', icon: Settings },
    { id: 'manufacturers', label: 'Manufacturers', icon: BarChart3 },
    { id: 'trends', label: 'Quarterly Trends', icon: TrendingUp },
  ]

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-4 border border-gold-400/20">
          <p className="text-white font-semibold">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-gold-400">
              {entry.dataKey}: {
                entry.dataKey.includes('revenue') || entry.dataKey.includes('taxes')
                  ? formatCurrency(entry.value)
                  : entry.dataKey === 'growth'
                  ? formatPercentage(entry.value)
                  : entry.value
              }
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <section id="analysis" className="section-padding bg-slate-900/50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Data <span className="gradient-text">Analysis</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Interactive visualizations from uploaded Montana VGM reports
          </p>
          {reports.length > 0 && (
            <p className="text-sm text-slate-400 mt-2">
              Analyzing {reports.length} report(s) with {analytics.length} machine models
            </p>
          )}
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {(() => {
            const totalMachines = analytics.reduce((sum, a) => sum + a.totalMachines, 0)
            const totalDailyIncome = analytics.reduce((sum, a) => sum + a.totalIncomeYTD, 0)
            const avgIncomePerMachine = totalMachines > 0 ? totalDailyIncome / totalMachines : 0
            const highPerformers = analytics.filter(a => a.performance === 'high').length
            
            return [
              { icon: Settings, label: 'Total Machines', value: totalMachines.toString(), change: 'Active' },
              { icon: DollarSign, label: 'Daily Income', value: formatCurrency(totalDailyIncome), change: 'Total' },
              { icon: TrendingUp, label: 'Avg per Machine', value: formatCurrency(avgIncomePerMachine), change: 'Daily' },
              { icon: Zap, label: 'High Performers', value: highPerformers.toString(), change: 'Models' },
            ]
          })().map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 text-center"
            >
              <metric.icon className="w-8 h-8 text-gold-400 mx-auto mb-3" />
              <p className="text-2xl font-bold text-white mb-1">{metric.value}</p>
              <p className="text-sm text-slate-400 mb-1">{metric.label}</p>
              <p className={`text-sm font-medium ${
                metric.change.includes('+') ? 'text-green-400' : 'text-slate-400'
              }`}>
                {metric.change}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                console.log('Switching to tab:', tab.id)
                setActiveTab(tab.id)
              }}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900'
                  : 'glass-card text-slate-300 hover:text-gold-400 border border-slate-600'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Chart Container */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card p-8"
        >
          {analytics.length === 0 ? (
            <div className="text-center py-16">
              <Settings className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No Data Available</h3>
              <p className="text-slate-300">Upload a Montana VGM report to see machine analysis</p>
            </div>
          ) : (
            <>
              {activeTab === 'machines' && (
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">Top Performing Machine Models</h3>
                  

                  
                  {/* Performance Chart */}
                  <div className="h-96 mb-8">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={analytics.slice(0, 10).map(m => ({
                        model: m.model,
                        value: Number(m.avgDailyIncomeYTD) || 0
                      }))}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis 
                          dataKey="model"
                          stroke="#9CA3AF"
                          tick={{ fill: '#9CA3AF' }}
                          angle={-45}
                          textAnchor="end"
                          height={80}
                        />
                        <YAxis 
                          stroke="#9CA3AF"
                          tick={{ fill: '#9CA3AF' }}
                          tickFormatter={(value) => `$${value.toFixed(0)}`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="value" fill="#fbbf24" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  
                  {/* Machine Details Table */}
                  <div className="space-y-3">
                    <h4 className="text-xl font-bold text-white mb-4">Machine Performance Details</h4>
                    {analytics.slice(0, 10).map((machine) => (
                      <div key={`${machine.manufacturer}-${machine.model}`} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="text-center">
                            <div className={`w-3 h-3 rounded-full ${
                              machine.performance === 'high' ? 'bg-green-400' :
                              machine.performance === 'medium' ? 'bg-yellow-400' : 'bg-red-400'
                            }`} />
                          </div>
                          <div>
                            <p className="text-white font-bold">{machine.model}</p>
                            <p className="text-slate-400 text-sm">{machine.manufacturer}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <p className="text-white font-semibold">{machine.totalMachines}</p>
                            <p className="text-slate-400 text-xs">Machines</p>
                          </div>
                          <div className="text-center">
                            <p className="text-gold-400 font-bold">{formatCurrency(machine.avgDailyIncomeYTD)}</p>
                            <p className="text-slate-400 text-xs">Avg Daily</p>
                          </div>
                          <div className="text-center">
                            <div className={`flex items-center ${
                              machine.trend === 'up' ? 'text-green-400' :
                              machine.trend === 'down' ? 'text-red-400' : 'text-slate-400'
                            }`}>
                              {machine.trend === 'up' && <TrendingUp className="w-4 h-4" />}
                              {machine.trend === 'down' && <TrendingDown className="w-4 h-4" />}
                              <span className="text-xs ml-1 capitalize">{machine.trend}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'manufacturers' && (
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">Manufacturer Analysis</h3>
                  
                  {/* Manufacturer Summary */}
                  <div className="h-96 mb-8">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={(() => {
                        const manufacturerData = reports.flatMap(r => r.manufacturers).reduce((acc, mfg) => {
                          const existing = acc.find(m => m.name === mfg.name)
                          if (existing) {
                            existing.totalMachines += mfg.totalMachines.q1 + mfg.totalMachines.q2 + mfg.totalMachines.q3
                            existing.models += mfg.models.length
                          } else {
                            acc.push({
                              name: mfg.name.split(' ')[0], // Shortened name
                              totalMachines: mfg.totalMachines.q1 + mfg.totalMachines.q2 + mfg.totalMachines.q3,
                              models: mfg.models.length
                            })
                          }
                          return acc
                        }, [] as any[])
                        return manufacturerData.sort((a, b) => b.totalMachines - a.totalMachines)
                      })()}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis 
                          dataKey="name" 
                          stroke="#9CA3AF"
                          tick={{ fill: '#9CA3AF' }}
                          angle={-45}
                          textAnchor="end"
                          height={100}
                        />
                        <YAxis 
                          stroke="#9CA3AF"
                          tick={{ fill: '#9CA3AF' }}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="totalMachines" fill="#fbbf24" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {activeTab === 'trends' && (
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">Quarterly Income Trends</h3>
                  
                  {/* Top 5 Models Trend */}
                  <div className="h-96 mb-8">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={(() => {
                        const quarters = ['Q1', 'Q2', 'Q3']
                        return quarters.map(quarter => {
                          const quarterData: any = { quarter }
                          analytics.slice(0, 5).forEach(machine => {
                            const qData = machine.quarterlyTrend.find(q => q.quarter === quarter)
                            quarterData[machine.model] = qData?.avgDailyIncome || 0
                          })
                          return quarterData
                        })
                      })()}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis 
                          dataKey="quarter" 
                          stroke="#9CA3AF"
                          tick={{ fill: '#9CA3AF' }}
                        />
                        <YAxis 
                          stroke="#9CA3AF"
                          tick={{ fill: '#9CA3AF' }}
                          tickFormatter={(value) => `$${value}`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        {analytics.slice(0, 5).map((machine, index) => (
                          <Line 
                            key={machine.model}
                            type="monotone" 
                            dataKey={machine.model}
                            stroke={COLORS[index % COLORS.length]} 
                            strokeWidth={2}
                            dot={{ strokeWidth: 2, r: 4 }}
                          />
                        ))}
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default DataVisualization