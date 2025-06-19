import Navigation from './components/Navigation'
import Hero from './components/Hero'
import ReportUploader, { DataProvider } from './components/ReportUploader'
import DataVisualization from './components/DataVisualization'
import About from './components/About'

function App() {
  console.log('App component rendered')
  
  return (
    <DataProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
        <Navigation />
        <Hero />
        <ReportUploader />
        <DataVisualization />
        <About />
      </div>
    </DataProvider>
  )
}

export default App