import React from 'react'
import CreateCharacter from './CreateCharacter'
import { Character } from '../types'
import { useNavigate } from 'react-router-dom'

interface Props {
  onCreate: (c: Character) => void
}

const CreatePage: React.FC<Props> = ({ onCreate }) => {
  const navigate = useNavigate()

  const handleCreate = (c: Character) => {
    console.log('Created character', c)
    onCreate(c)
    navigate('/')
  }

  return (
    <div className="max-w-lg mx-auto">
      <CreateCharacter onCreate={handleCreate} />
    </div>
  )
}

export default CreatePage
