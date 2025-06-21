import React from 'react'

interface Props {
  onRandom: () => void
  onCreate: () => void
}

const Randomizer: React.FC<Props> = ({ onRandom, onCreate }) => (
  <div className="flex space-x-2">
    <button onClick={onRandom} className="px-4 py-2 bg-slate-300 dark:bg-slate-600 rounded text-slate-900 dark:text-white">
      Random
    </button>
    <button
      onClick={onCreate}
      className="px-4 py-2 bg-gold-500 rounded text-slate-900 font-bold"
    >
      Create
    </button>
  </div>
)

export default Randomizer
