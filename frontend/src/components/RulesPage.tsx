import React from 'react'

const RulesPage: React.FC = () => (
  <div className="space-y-8">
    <section>
      <h2 className="text-xl font-bold mb-2 theme-text">Far County Rules</h2>
      <iframe
        src="/pdfs/far_county.pdf"
        className="w-full h-[600px] border border-[var(--fc-border)]"
      ></iframe>
    </section>
    <section>
      <h2 className="text-xl font-bold mb-2 theme-text">Character Sheet</h2>
      <iframe
        src="/pdfs/charsheet.pdf"
        className="w-full h-[600px] border border-[var(--fc-border)]"
      ></iframe>
    </section>
    <section>
      <h2 className="text-xl font-bold mb-2 theme-text">Shopping List</h2>
      <iframe
        src="/pdfs/shopping_list.pdf"
        className="w-full h-[600px] border border-[var(--fc-border)]"
      ></iframe>
    </section>
  </div>
)

export default RulesPage
