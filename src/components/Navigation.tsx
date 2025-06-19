import { Menu, X, UserPlus } from 'lucide-react'
import { useState } from 'react'

interface Props {
  onCreate: () => void
}

export default function Navigation({ onCreate }: Props) {
  const [open, setOpen] = useState(false)
  const toggle = () => setOpen(!open)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/10">
      <div className="container-custom flex items-center justify-between h-16 px-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center text-slate-900 font-bold">FC</div>
          <span className="text-xl font-bold gradient-text">Far County Manager</span>
        </div>
        <div className="hidden md:flex items-center space-x-6">
          <button onClick={onCreate} className="flex items-center space-x-2 text-slate-300 hover:text-gold-400">
            <UserPlus className="w-5 h-5" />
            <span>New Character</span>
          </button>
        </div>
        <button onClick={toggle} className="md:hidden text-slate-300 hover:text-gold-400">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10 px-4 py-4">
          <button onClick={() => { toggle(); onCreate() }} className="flex items-center space-x-3 text-slate-300 hover:text-gold-400 w-full">
            <UserPlus className="w-5 h-5" />
            <span>New Character</span>
          </button>
        </div>
      )}
    </nav>
  )
}
