import React from 'react'
import useTheme from '../hooks/useTheme'

interface Props {
  onRandom: () => void
  onCreate: () => void
}

const Randomizer: React.FC<Props> = ({ onRandom, onCreate }) => {
  const { theme } = useTheme()
  return (
    <div className="flex space-x-2" data-theme={theme}>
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
}

export default Randomizer
