import { VGMReport, ManufacturerData, ModelData, QuarterlyMachineData } from '../types'
import * as pdfjsLib from 'pdfjs-dist'

// Set up the worker - use local file
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

export const parseMontanaVGMReport = async (file: File): Promise<VGMReport> => {
  console.log('Starting PDF parsing for file:', file.name, 'size:', file.size)
  
  try {
    // Extract text from the actual PDF file
    const text = await extractTextFromPDF(file)
    console.log('Extracted text length:', text.length)
    console.log('First 1000 chars:', text.substring(0, 1000))
    console.log('Last 500 chars:', text.substring(text.length - 500))
    
    const report: VGMReport = {
      id: Math.random().toString(36).substr(2, 9),
      fiscalYear: extractFiscalYear(text),
      fileName: file.name,
      uploadDate: new Date(),
      manufacturers: parseManufacturers(text)
    }
    
    console.log('Parsed report with', report.manufacturers.length, 'manufacturers')
    return report
  } catch (error) {
    console.error('Error parsing PDF:', error)
    throw new Error(`Failed to parse PDF: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

const extractTextFromPDF = async (file: File): Promise<string> => {
  console.log('Extracting text from PDF:', file.name, 'size:', file.size)
  
  try {
    // Convert File to ArrayBuffer
    const arrayBuffer = await file.arrayBuffer()
    
    // Load the PDF document
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
    console.log('PDF loaded successfully, pages:', pdf.numPages)
    
    let fullText = ''
    
    // Extract text from all pages
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum)
      const textContent = await page.getTextContent()
      
      // Combine all text items from the page
      const pageText = textContent.items
        .filter((item: any) => item.str) // Filter out empty strings
        .map((item: any) => item.str)
        .join(' ')
      
      fullText += pageText + '\n'
      console.log(`Page ${pageNum} extracted, length:`, pageText.length)
    }
    
    console.log('Total extracted text length:', fullText.length)
    return fullText
    
  } catch (error) {
    console.error('Error extracting text from PDF:', error)
    throw new Error(`PDF text extraction failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

const extractFiscalYear = (text: string): number => {
  const yearMatch = text.match(/Fiscal Year (\d{4})/)
  return yearMatch ? parseInt(yearMatch[1]) : new Date().getFullYear()
}

const parseManufacturers = (text: string): ManufacturerData[] => {
  console.log('Parsing manufacturers from extracted text')
  const manufacturers: ManufacturerData[] = []
  
  // Clean up the text and split into lines
  const lines = text.split(/\n+/).map(line => line.trim()).filter(line => line.length > 0)
  console.log('Total lines to process:', lines.length)
  console.log('Sample lines:')
  lines.slice(0, 20).forEach((line, i) => console.log(`Line ${i}: ${line}`))
  
  let currentManufacturer = ''
  let currentModels: ModelData[] = []
  let currentTotals = { q1: 0, q2: 0, q3: 0, q4: 0 }
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    
    // Check if this is a manufacturer line (all caps with company keywords)
    if (isManufacturerLine(line)) {
      // Save previous manufacturer if exists
      if (currentManufacturer && currentModels.length > 0) {
        manufacturers.push({
          name: currentManufacturer,
          models: currentModels,
          totalMachines: currentTotals
        })
      }
      
      // Start new manufacturer
      currentManufacturer = line
      currentModels = []
      currentTotals = { q1: 0, q2: 0, q3: 0, q4: 0 }
      console.log('Found manufacturer:', currentManufacturer)
      
    } else if (currentManufacturer && isModelDataLine(line)) {
      // Parse model data line
      const model = parseModelLineFromExtractedText(line, currentManufacturer)
      if (model) {
        currentModels.push(model)
        console.log(`Parsed model: ${model.name}`)
      }
      
    } else if (line.startsWith('VGM TOTAL') && currentManufacturer) {
      // Parse manufacturer totals
      const totals = parseVGMTotalLine(line)
      if (totals) {
        currentTotals = totals
      }
    }
  }
  
  // Don't forget the last manufacturer
  if (currentManufacturer && currentModels.length > 0) {
    manufacturers.push({
      name: currentManufacturer,
      models: currentModels,
      totalMachines: currentTotals
    })
  }
  
  console.log('Parsed manufacturers:', manufacturers.length)
  
  // If we didn't find any manufacturers with the structured approach, try fallback parsing
  if (manufacturers.length === 0) {
    console.log('No manufacturers found with structured parsing, trying fallback approach')
    return parseFallbackManufacturers(text)
  }
  
  manufacturers.forEach((mfg, index) => {
    console.log(`Manufacturer ${index + 1}: ${mfg.name} with ${mfg.models.length} models`)
    mfg.models.forEach(model => {
      console.log(`  - Model: ${model.name}`)
    })
  })
  return manufacturers
}

const isManufacturerLine = (line: string): boolean => {
  // Check for manufacturer patterns - be more flexible
  const manufacturerPatterns = [
    // Standard company patterns
    /^[A-Z][A-Z\s&,\.]+(?:LLC|LIMITED|CORP|GAMING|GAMES|INTERNATIONAL|INC|AMUSEMENT|DIST|INDUSTRIES|RMI)/i,
    // Specific known manufacturers
    /^AINSWORTH GAME TECHNOLOGY/i,
    /^EPIC SOFTWARE/i,
    /^FLEETWOOD/i,
    /^GRAND VISION/i,
    /^MTD GAMING/i,
    /^ROCKY MOUNTAIN/i,
    /^SPIELO/i,
    /^SUMMIT/i,
    /^U1 GAMING/i,
    /^FORTUNET/i
  ]
  
  const isMatch = manufacturerPatterns.some(pattern => pattern.test(line))
  if (isMatch) {
    console.log('Found manufacturer line:', line)
  }
  return isMatch
}

const isModelDataLine = (line: string): boolean => {
  // Look for lines that contain machine counts and dollar amounts
  // Format: ModelName NumberValue $DollarAmount NumberValue $DollarAmount ...
  const hasModelPattern = /^[A-Za-z0-9\-_]+/.test(line)
  const hasDollarAmount = /\$\d+\.\d+/.test(line)
  const hasNumbers = /\d+/.test(line)
  
  const isModel = hasModelPattern && hasDollarAmount && hasNumbers
  if (isModel) {
    console.log('Found model data line:', line.substring(0, 100))
  }
  return isModel
}

const parseModelLineFromExtractedText = (line: string, manufacturer: string): ModelData | null => {
  // Split the line by spaces and extract the data
  const parts = line.split(/\s+/).filter(p => p.length > 0)
  
  if (parts.length < 9) {
    console.log('Skipping line with insufficient data:', line)
    return null
  }
  
  try {
    const modelName = parts[0]
    
    // Find dollar amounts and machine counts
    const dollarIndices = []
    const machineCountIndices = []
    
    for (let i = 0; i < parts.length; i++) {
      if (parts[i].startsWith('$')) {
        dollarIndices.push(i)
        if (i > 0 && /^\d+$/.test(parts[i - 1])) {
          machineCountIndices.push(i - 1)
        }
      }
    }
    
    if (dollarIndices.length < 3 || machineCountIndices.length < 3) {
      console.log('Not enough data pairs found in line:', line)
      return null
    }
    
    const quarterlyData: QuarterlyMachineData[] = []
    
    for (let q = 0; q < Math.min(4, machineCountIndices.length); q++) {
      const machineCount = parseInt(parts[machineCountIndices[q]]) || 0
      const avgDailyIncome = parseFloat(parts[dollarIndices[q]].replace('$', '')) || 0
      
      quarterlyData.push({
        quarter: ['Q1', 'Q2', 'Q3', 'Q4'][q] as 'Q1' | 'Q2' | 'Q3' | 'Q4',
        machineCount,
        avgDailyIncome,
        totalDailyIncome: machineCount * avgDailyIncome
      })
    }
    
    console.log(`Parsed ${modelName}: Q1=${quarterlyData[0]?.machineCount}@$${quarterlyData[0]?.avgDailyIncome}`)
    
    return {
      name: modelName,
      manufacturer,
      quarterlyData
    }
    
  } catch (error) {
    console.error('Error parsing model line:', line, error)
    return null
  }
}

const parseVGMTotalLine = (line: string): { q1: number, q2: number, q3: number, q4: number } | null => {
  const parts = line.split(/\s+/)
  if (parts.length < 5) return null
  
  return {
    q1: parseInt(parts[2]) || 0,
    q2: parseInt(parts[3]) || 0,
    q3: parseInt(parts[4]) || 0,
    q4: parseInt(parts[5]) || 0
  }
}

// Improved parsing that extracts real data from PDF text
const parseFallbackManufacturers = (text: string): ManufacturerData[] => {
  console.log('Using improved parsing approach')
  const manufacturers: ManufacturerData[] = []
  
  // Split text into sections and look for data patterns
  const lines = text.split(/\n/).map(line => line.trim()).filter(line => line.length > 0)
  console.log('Processing', lines.length, 'lines for real data extraction')
  
  // Look for manufacturer sections in the text
  const manufacturerSections = extractManufacturerSections(lines)
  
  manufacturerSections.forEach(section => {
    const manufacturer = parseManufacturerFromSection(section)
    if (manufacturer && manufacturer.models.length > 0) {
      manufacturers.push(manufacturer)
    }
  })
  
  console.log(`Improved parsing found ${manufacturers.length} manufacturers with real data`)
  return manufacturers
}

const extractManufacturerSections = (lines: string[]): string[][] => {
  const sections: string[][] = []
  let currentSection: string[] = []
  
  const manufacturerKeywords = ['TECHNOLOGY', 'SOFTWARE', 'GAMING', 'MANUFACTURING', 'INDUSTRIES', 'INTERNATIONAL', 'AMUSEMENT', 'LIMITED', 'LLC', 'INC']
  
  for (const line of lines) {
    // Check if this line is a manufacturer name
    const isManufacturerLine = manufacturerKeywords.some(keyword => 
      line.includes(keyword) && line.toUpperCase() === line && line.length > 10
    )
    
    if (isManufacturerLine) {
      // Start new section
      if (currentSection.length > 0) {
        sections.push([...currentSection])
      }
      currentSection = [line]
    } else if (currentSection.length > 0) {
      currentSection.push(line)
    }
  }
  
  // Don't forget the last section
  if (currentSection.length > 0) {
    sections.push(currentSection)
  }
  
  console.log(`Found ${sections.length} manufacturer sections`)
  return sections
}

const parseManufacturerFromSection = (sectionLines: string[]): ManufacturerData | null => {
  if (sectionLines.length === 0) return null
  
  const manufacturerName = sectionLines[0]
  console.log('Parsing manufacturer section:', manufacturerName)
  
  const models: ModelData[] = []
  
  // Look for model data lines (lines with machine numbers and dollar amounts)
  for (let i = 1; i < sectionLines.length; i++) {
    const line = sectionLines[i]
    
    // Skip header lines and totals
    if (line.includes('VGM TOTAL') || line.includes('VGM#') || line.includes('Q1') || line.includes('Q2')) {
      continue
    }
    
    // Look for lines that start with a model name and contain numbers and dollar signs
    if (hasModelDataPattern(line)) {
      const model = parseModelFromLine(line, manufacturerName)
      if (model) {
        models.push(model)
        console.log(`Extracted model: ${model.name}`)
      }
    }
  }
  
  if (models.length === 0) {
    console.log('No models found for manufacturer:', manufacturerName)
    return null
  }
  
  return {
    name: manufacturerName,
    models,
    totalMachines: { q1: 0, q2: 0, q3: 0, q4: 0 } // Will be calculated
  }
}

const hasModelDataPattern = (line: string): boolean => {
  // Look for pattern: ModelName followed by numbers and dollar amounts
  const hasNumbers = /\d+/.test(line)
  const hasDollar = /\$\d+\.\d+/.test(line)
  const startsWithAlphanumeric = /^[A-Za-z0-9\-_]/.test(line)
  
  return hasNumbers && hasDollar && startsWithAlphanumeric && line.length > 10
}

const parseModelFromLine = (line: string, manufacturer: string): ModelData | null => {
  console.log('Parsing model line:', line)
  
  // Split by whitespace and try to extract data
  const parts = line.split(/\s+/)
  
  if (parts.length < 5) {
    console.log('Line too short:', line)
    return null
  }
  
  const modelName = parts[0]
  
  // Find all numbers and dollar amounts in the line
  const numbers: number[] = []
  const dollarAmounts: number[] = []
  
  for (const part of parts) {
    if (part.startsWith('$')) {
      const amount = parseFloat(part.replace('$', ''))
      if (!isNaN(amount)) {
        dollarAmounts.push(amount)
      }
    } else if (/^\d+$/.test(part)) {
      const num = parseInt(part)
      if (!isNaN(num)) {
        numbers.push(num)
      }
    }
  }
  
  console.log(`Model ${modelName}: found ${numbers.length} numbers, ${dollarAmounts.length} dollar amounts`)
  
  // Try to construct quarterly data from what we found
  const quarterlyData: QuarterlyMachineData[] = []
  
  // Assume we have pairs of (machine count, daily income) for each quarter
  const maxQuarters = Math.min(4, Math.min(numbers.length, dollarAmounts.length))
  
  for (let q = 0; q < maxQuarters; q++) {
    const machineCount = numbers[q] || 0
    const avgDailyIncome = dollarAmounts[q] || 0
    
    quarterlyData.push({
      quarter: ['Q1', 'Q2', 'Q3', 'Q4'][q] as 'Q1' | 'Q2' | 'Q3' | 'Q4',
      machineCount,
      avgDailyIncome,
      totalDailyIncome: machineCount * avgDailyIncome
    })
  }
  
  // Fill remaining quarters with zeros
  while (quarterlyData.length < 4) {
    quarterlyData.push({
      quarter: ['Q1', 'Q2', 'Q3', 'Q4'][quarterlyData.length] as 'Q1' | 'Q2' | 'Q3' | 'Q4',
      machineCount: 0,
      avgDailyIncome: 0,
      totalDailyIncome: 0
    })
  }
  
  console.log(`Created model ${modelName} with ${quarterlyData.filter(q => q.machineCount > 0).length} active quarters`)
  
  return {
    name: modelName,
    manufacturer,
    quarterlyData
  }
}



export const analyzeMachineData = (report: VGMReport) => {
  console.log('Analyzing machine data for report:', report.id)
  
  const allModels = report.manufacturers.flatMap(m => m.models)
  const analytics = allModels.map(model => {
    // Calculate weighted average daily income across quarters with active machines
    const activeQuarters = model.quarterlyData.filter(q => q.machineCount > 0)
    const totalMachineQuarters = activeQuarters.reduce((sum, q) => sum + q.machineCount, 0)
    const weightedIncomeSum = activeQuarters.reduce((sum, q) => sum + (q.avgDailyIncome * q.machineCount), 0)
    const avgDailyIncomeYTD = totalMachineQuarters > 0 ? weightedIncomeSum / totalMachineQuarters : 0
    
    // Total machines is the average across active quarters
    const totalMachines = activeQuarters.length > 0 ? 
      Math.round(activeQuarters.reduce((sum, q) => sum + q.machineCount, 0) / activeQuarters.length) : 0
    
    // Total daily income is the sum of all quarter daily incomes
    const totalIncomeYTD = activeQuarters.reduce((sum, q) => sum + q.totalDailyIncome, 0)
    
    // Determine performance tier based on average daily income
    let performance: 'high' | 'medium' | 'low' = 'medium'
    if (avgDailyIncomeYTD > 150) performance = 'high'
    else if (avgDailyIncomeYTD < 80) performance = 'low'
    
    // Calculate trend from Q1 to Q3
    const q1Income = model.quarterlyData.find(q => q.quarter === 'Q1')?.avgDailyIncome || 0
    const q3Income = model.quarterlyData.find(q => q.quarter === 'Q3')?.avgDailyIncome || 0
    let trend: 'up' | 'down' | 'stable' = 'stable'
    if (q1Income > 0 && q3Income > 0) {
      if (q3Income > q1Income * 1.1) trend = 'up'
      else if (q3Income < q1Income * 0.9) trend = 'down'
    }
    
    const result = {
      model: model.name,
      manufacturer: model.manufacturer,
      totalMachines,
      avgDailyIncomeYTD,
      totalIncomeYTD,
      performance,
      trend,
      quarterlyTrend: model.quarterlyData
    }
    
    console.log(`Analyzed ${model.name}: avgIncome=$${avgDailyIncomeYTD.toFixed(2)}, machines=${totalMachines}, performance=${performance}`)
    return result
  })
  
  console.log('Machine analytics completed:', analytics.length, 'models analyzed')
  return analytics.sort((a, b) => b.avgDailyIncomeYTD - a.avgDailyIncomeYTD)
}