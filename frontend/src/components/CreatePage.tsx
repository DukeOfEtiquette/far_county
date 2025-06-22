import React from 'react'
import CreateCharacter from './CreateCharacter'
import { Character } from '../types'
import { useNavigate } from 'react-router-dom'
import useTheme from '../hooks/useTheme'

interface Props {
  onCreate: (c: Character) => void
}

const CreatePage: React.FC<Props> = ({ onCreate }) => {
  const { theme } = useTheme()
  const navigate = useNavigate()

  const handleCreate = (c: Character) => {
    onCreate(c)
    navigate('/')
  }

  return (
    <div className="max-w-lg mx-auto" data-theme={theme}>
      <CreateCharacter onCreate={handleCreate} />
    </div>
  )
}

export default CreatePage
