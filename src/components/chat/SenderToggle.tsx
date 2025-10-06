'use client'

interface SenderToggleProps {
  currentSender: 'Rasel' | 'Sabrin'
  onToggle: (sender: 'Rasel' | 'Sabrin') => void
}

export default function SenderToggle({ currentSender, onToggle }: SenderToggleProps) {
  return (
    <div className="flex bg-gray-700 rounded-lg p-1">
      <button
        onClick={() => onToggle('Rasel')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          currentSender === 'Rasel'
            ? 'bg-white text-gray-900 shadow-sm'
            : 'text-gray-300 hover:text-white'
        }`}
      >
        Rasel
      </button>
      <button
        onClick={() => onToggle('Sabrin')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          currentSender === 'Sabrin'
            ? 'bg-white text-gray-900 shadow-sm'
            : 'text-gray-300 hover:text-white'
        }`}
      >
        Sabrin
      </button>
    </div>
  )
}
