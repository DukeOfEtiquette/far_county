import React from 'react'
import useTheme from '../hooks/useTheme'

const RulesPage: React.FC = () => {
  const { theme } = useTheme()
  return (
  <div className="space-y-8" data-theme={theme}>
    <section>
      <h2 className="text-xl font-bold mb-2 text-amberlite">Far County Rules</h2>
      <iframe
        src="/pdfs/far_county.pdf"
        className="w-full h-[600px] border border-bronze"
      ></iframe>
    </section>
    <section>
      <h2 className="text-xl font-bold mb-2 text-amberlite">Character Sheet</h2>
      <iframe
        src="/pdfs/charsheet.pdf"
        className="w-full h-[600px] border border-bronze"
      ></iframe>
    </section>
    <section>
      <h2 className="text-xl font-bold mb-2 text-amberlite">Shopping List</h2>
      <iframe
        src="/pdfs/shopping_list.pdf"
        className="w-full h-[600px] border border-bronze"
      ></iframe>
    </section>
  </div>
  )
}

export default RulesPage
