import React from 'react'

const RulesPage: React.FC = () => (
  <div className="space-y-8">
    <section>
      <h2 className="text-xl text-teal-300 font-display mb-2">Far County Rules</h2>
      <iframe
        src="/pdfs/far_county.pdf"
        className="w-full h-[600px] border border-slate-300"
      ></iframe>
    </section>
    <section>
      <h2 className="text-xl text-teal-300 font-display mb-2">Character Sheet</h2>
      <iframe
        src="/pdfs/charsheet.pdf"
        className="w-full h-[600px] border border-slate-300"
      ></iframe>
    </section>
    <section>
      <h2 className="text-xl text-teal-300 font-display mb-2">Shopping List</h2>
      <iframe
        src="/pdfs/shopping_list.pdf"
        className="w-full h-[600px] border border-slate-300"
      ></iframe>
    </section>
  </div>
)

export default RulesPage
