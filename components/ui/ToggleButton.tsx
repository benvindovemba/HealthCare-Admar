// components/ui/ToggleButton.tsx
export function ToggleButton({ expanded, onClick }: { expanded: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-full text-sm sm:text-base font-semibold shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
    >
      <span>{expanded ? 'Ver menos' : 'Ver mais'}</span>
      <svg
        className={`w-4 h-4 transform transition-transform duration-300 ${expanded ? '-rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  )
}
