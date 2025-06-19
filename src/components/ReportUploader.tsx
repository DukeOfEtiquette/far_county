import React, { useState, useCallback, createContext, useContext } from 'react'
import { Upload, FileText, AlertCircle, CheckCircle, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { parseMontanaVGMReport, analyzeMachineData } from '../utils/pdfParser'
import { VGMReport, MachineAnalytics } from '../types'

// Context for sharing parsed data with other components
interface DataContextType {
  reports: VGMReport[]
  analytics: MachineAnalytics[]
  addReport: (report: VGMReport) => void
}

const DataContext = createContext<DataContextType>({
  reports: [],
  analytics: [],
  addReport: () => {}
})

export const useReportData = () => useContext(DataContext)

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reports, setReports] = useState<VGMReport[]>([])
  const [analytics, setAnalytics] = useState<MachineAnalytics[]>([])
  
  const addReport = (report: VGMReport) => {
    console.log('Adding report to context:', report.id)
    setReports(prev => [...prev, report])
    const newAnalytics = analyzeMachineData(report)
    setAnalytics(prev => [...prev, ...newAnalytics])
  }
  
  return (
    <DataContext.Provider value={{ reports, analytics, addReport }}>
      {children}
    </DataContext.Provider>
  )
}

interface UploadedFile {
  id: string
  name: string
  size: number
  uploadDate: Date
  status: 'uploading' | 'processing' | 'completed' | 'error'
  errorMessage?: string
}

const ReportUploader: React.FC = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isDragOver, setIsDragOver] = useState(false)
  const { addReport } = useReportData()
  
  console.log('ReportUploader component rendered, uploadedFiles:', uploadedFiles.length)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = Array.from(e.dataTransfer.files)
    console.log('Files dropped:', files.length)
    
    processFiles(files)
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    console.log('Files selected:', files.length)
    
    processFiles(files)
  }, [])

  const processFiles = async (files: File[]) => {
    console.log('Processing', files.length, 'files')
    
    for (const file of files) {
      if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
        const newFile: UploadedFile = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: file.size,
          uploadDate: new Date(),
          status: 'uploading'
        }
        
        setUploadedFiles(prev => [...prev, newFile])
        
        try {
          // Update status to processing
          setUploadedFiles(prev => 
            prev.map(f => 
              f.id === newFile.id 
                ? { ...f, status: 'processing' }
                : f
            )
          )
          
          // Parse the PDF
          console.log('Parsing PDF:', file.name)
          const report = await parseMontanaVGMReport(file)
          
          // Add parsed report to context
          addReport(report)
          
          // Update status to completed
          setUploadedFiles(prev => 
            prev.map(f => 
              f.id === newFile.id 
                ? { ...f, status: 'completed' }
                : f
            )
          )
          
          console.log('Successfully processed file:', file.name)
        } catch (error) {
          console.error('Error processing file:', file.name, error)
          const errorMessage = error instanceof Error ? error.message : 'Failed to parse PDF content'
          setUploadedFiles(prev => 
            prev.map(f => 
              f.id === newFile.id 
                ? { ...f, status: 'error', errorMessage }
                : f
            )
          )
        }
      } else {
        const errorFile: UploadedFile = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: file.size,
          uploadDate: new Date(),
          status: 'error',
          errorMessage: 'Only PDF files are supported'
        }
        
        setUploadedFiles(prev => [...prev, errorFile])
      }
    }
  }

  const removeFile = (id: string) => {
    console.log('Removing file with id:', id)
    setUploadedFiles(prev => prev.filter(f => f.id !== id))
  }

  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    if (bytes === 0) return '0 Bytes'
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
  }

  const getStatusIcon = (status: UploadedFile['status']) => {
    switch (status) {
      case 'uploading':
      case 'processing':
        return <div className="w-4 h-4 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-400" />
    }
  }

  return (
    <section id="upload" className="section-padding bg-slate-800/50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Upload <span className="gradient-text">Reports</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Upload Montana DOJ VGM (Video Gaming Machine) quarterly performance reports for detailed machine analysis
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Upload Zone */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className={`glass-card p-8 mb-8 border-2 border-dashed transition-all duration-200 ${
              isDragOver 
                ? 'border-gold-400 bg-gold-400/10' 
                : 'border-slate-600 hover:border-gold-400/50'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="text-center">
              <Upload className="w-16 h-16 text-gold-400 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-2">
                Drag & Drop VGM Reports
              </h3>
              <p className="text-slate-300 mb-6">
                Upload Montana DOJ VGM quarterly reports (like mtR53_20FY2025.pdf)
              </p>
              
              <input
                type="file"
                multiple
                accept=".pdf,application/pdf"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              
              <label
                htmlFor="file-upload"
                className="inline-block px-6 py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-semibold rounded-lg hover:from-gold-400 hover:to-gold-500 transition-all duration-200 cursor-pointer"
              >
                Select Files
              </label>
              
              <p className="text-sm text-slate-400 mt-4">
                Supports Montana DOJ VGM report PDFs • Example: mtR53_20FY2025.pdf
              </p>
              
              <div className="mt-4 pt-4 border-t border-slate-600">
                <button
                  onClick={async () => {
                    console.log('Loading sample PDF for testing')
                    try {
                      const response = await fetch('/mtR53_20FY2025.pdf')
                      const blob = await response.blob()
                      const file = new File([blob], 'mtR53_20FY2025.pdf', { type: 'application/pdf' })
                      processFiles([file])
                    } catch (error) {
                      console.error('Error loading sample PDF:', error)
                    }
                  }}
                  className="px-4 py-2 bg-slate-600 text-slate-200 rounded hover:bg-slate-500 transition-colors text-sm"
                >
                  Test with Sample PDF
                </button>
                <p className="text-xs text-slate-500 mt-2">
                  Loads the sample mtR53_20FY2025.pdf for testing
                </p>
              </div>
            </div>
          </motion.div>

          {/* File List */}
          {uploadedFiles.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6"
            >
              <h4 className="text-xl font-semibold text-white mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Uploaded Files ({uploadedFiles.length})
              </h4>
              
              <div className="space-y-3">
                {uploadedFiles.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border border-slate-600"
                  >
                    <div className="flex items-center space-x-3 flex-1">
                      {getStatusIcon(file.status)}
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate">
                          {file.name}
                        </p>
                        <p className="text-sm text-slate-400">
                          {formatFileSize(file.size)} • {file.uploadDate.toLocaleString()}
                        </p>
                        {file.errorMessage && (
                          <p className="text-sm text-red-400 mt-1">
                            {file.errorMessage}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <button
                      onClick={() => removeFile(file.id)}
                      className="text-slate-400 hover:text-red-400 transition-colors p-2"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              
              {uploadedFiles.some(f => f.status === 'completed') && (
                <div className="mt-6 text-center">
                  <button
                    onClick={() => {
                      console.log('Starting analysis of completed files')
                      const element = document.querySelector('#analysis')
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' })
                      }
                    }}
                    className="px-6 py-3 bg-gradient-to-r from-montana-500 to-montana-600 text-white font-semibold rounded-lg hover:from-montana-400 hover:to-montana-500 transition-all duration-200"
                  >
                    View Analysis
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ReportUploader