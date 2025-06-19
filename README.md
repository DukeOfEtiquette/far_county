# Montana VGM (Video Gaming Machine) Analysis

A specialized React/TypeScript web application for analyzing Montana Department of Justice Gambling Control Division VGM quarterly performance reports.

## Features

- **VGM Report Processing**: Upload and parse Montana DOJ VGM quarterly reports (mtR53_20FY2025.pdf format)
- **Machine Performance Analysis**: Detailed analysis of individual machine models and manufacturers
- **Interactive Visualizations**: Charts showing daily income, machine counts, and performance trends
- **Performance Ranking**: Identify top-performing machine models and compare manufacturers
- **Quarterly Trends**: Track machine performance changes across reporting periods
- **Real-time Processing**: Instant analysis and visualization of uploaded reports
- **Privacy-First**: All processing happens locally in your browser

## Technology Stack

- **React 18** with TypeScript for type safety
- **Vite** for fast development and building
- **Tailwind CSS** for styling with custom Montana-themed color palette
- **Framer Motion** for smooth animations
- **Recharts** for interactive data visualizations
- **React Query** for state management
- **Lucide React** for modern icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd montana_gambling_quarter_analysis
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Building for Production

```bash
npm run build
```

## Usage

1. **Upload Reports**: Visit the upload section and drag-and-drop PDF reports from the [Montana DOJ website](https://dojmt.gov/gaming/statistics-reports)

2. **View Analysis**: Navigate to the analysis section to see interactive charts showing:
   - Quarterly revenue trends
   - Growth rates over time
   - Revenue breakdown by gambling category
   - Top locations by revenue

3. **Explore Data**: Use the interactive tabs to switch between different visualizations and metrics

## Data Sources

All data comes from official Montana Department of Justice Gambling Control Division quarterly reports available at:
- [DOJ Gaming Homepage](https://dojmt.gov/gaming/)
- [Statistics & Reports](https://dojmt.gov/gaming/statistics-reports)

## Features Overview

### Report Processing
- Automated PDF parsing and data extraction
- Support for multiple file uploads
- Real-time processing status
- Error handling for invalid files

### Data Visualization
- **Revenue Trends**: Bar charts showing quarterly revenue over time
- **Growth Analysis**: Line charts tracking percentage growth
- **Category Breakdown**: Pie charts and tables showing revenue by gambling type
- **Geographic Distribution**: Horizontal bar charts showing top locations

### User Experience
- Smooth animations and transitions
- Responsive design for all screen sizes
- Dark theme with Montana-inspired color palette
- Accessible navigation and controls

## Development

### Project Structure
```
src/
├── components/
│   ├── Navigation.tsx      # Main navigation bar
│   ├── Hero.tsx           # Landing section
│   ├── ReportUploader.tsx # File upload interface
│   ├── DataVisualization.tsx # Charts and analysis
│   └── About.tsx          # Information section
├── types/
│   └── index.ts           # TypeScript interfaces
├── App.tsx                # Main app component
├── main.tsx              # App entry point
└── index.css             # Global styles
```

### Key Technologies
- **Component Architecture**: Small, focused components following atomic design
- **State Management**: React Query for server state, local state with hooks
- **Styling**: Tailwind CSS with custom utilities and animations
- **Type Safety**: Comprehensive TypeScript interfaces
- **Performance**: Code splitting and optimized builds

## Contributing

This is an independent analysis tool designed to make Montana gambling data more accessible to researchers, journalists, and citizens.

## Disclaimer

This tool is not affiliated with the Montana Department of Justice. All data is sourced from publicly available reports on the official DOJ website.

---

🤖 Generated with [Memex](https://memex.tech)
Co-Authored-By: Memex <noreply@memex.tech>
