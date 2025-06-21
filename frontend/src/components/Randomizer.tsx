import React from 'react'

interface Props {
  onRandom: () => void
  onCreate: () => void
}

const Randomizer: React.FC<Props> = ({ onRandom, onCreate }) => (
  <div className="flex space-x-2">
    <button onClick={onRandom} className="px-4 py-2 bg-bronze rounded text-amberlite">
      Random
    </button>
    <button
      onClick={onCreate}
      className="px-4 py-2 bg-gold-500 rounded text-charred font-bold"
    >
      Create
    </button>
  </div>
)

export default Randomizer
