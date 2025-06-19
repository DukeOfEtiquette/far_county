export interface VGMReport {
  id: string
  fiscalYear: number
  fileName: string
  uploadDate: Date
  manufacturers: ManufacturerData[]
}

export interface ManufacturerData {
  name: string
  models: ModelData[]
  totalMachines: {
    q1: number
    q2: number
    q3: number
    q4: number
  }
}

export interface ModelData {
  name: string
  manufacturer: string
  quarterlyData: QuarterlyMachineData[]
}

export interface QuarterlyMachineData {
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4'
  machineCount: number
  avgDailyIncome: number
  totalDailyIncome: number
}

export interface MachineAnalytics {
  model: string
  manufacturer: string
  totalMachines: number
  avgDailyIncomeYTD: number
  totalIncomeYTD: number
  performance: 'high' | 'medium' | 'low'
  trend: 'up' | 'down' | 'stable'
  quarterlyTrend: QuarterlyMachineData[]
}

export interface ManufacturerSummary {
  name: string
  totalModels: number
  totalMachines: number
  avgDailyIncomePerMachine: number
  marketShare: number
  totalDailyIncome: number
}

export interface ReportSummary {
  fiscalYear: number
  totalManufacturers: number
  totalModels: number
  totalMachines: number
  totalDailyIncome: number
  avgIncomePerMachine: number
  topPerformingModels: MachineAnalytics[]
  topManufacturers: ManufacturerSummary[]
}