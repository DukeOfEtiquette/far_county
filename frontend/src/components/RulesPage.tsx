import React from 'react'
import { Theme } from '../hooks/useTheme'

interface Props { theme: Theme }

const RulesPage: React.FC<Props> = ({ theme }) => (
  <div className="space-y-8">
    <section>
      <h2 className={`text-xl font-bold mb-2 ${theme === 'western' ? 'text-amberlite' : theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Far County Rules</h2>
      <iframe
        src="/pdfs/far_county.pdf"
        className="w-full h-[600px] border border-bronze"
      ></iframe>
    </section>
    <section>
      <h2 className={`text-xl font-bold mb-2 ${theme === 'western' ? 'text-amberlite' : theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Character Sheet</h2>
      <iframe
        src="/pdfs/charsheet.pdf"
        className="w-full h-[600px] border border-bronze"
      ></iframe>
    </section>
    <section>
      <h2 className={`text-xl font-bold mb-2 ${theme === 'western' ? 'text-amberlite' : theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Shopping List</h2>
      <iframe
        src="/pdfs/shopping_list.pdf"
        className="w-full h-[600px] border border-bronze"
      ></iframe>
    </section>
  </div>
)

export default RulesPage
