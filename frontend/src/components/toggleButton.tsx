

export default function Toggle({enabled, setEnabled} : {enabled:boolean, setEnabled: React.Dispatch<React.SetStateAction<boolean>>}) {
  return (
    <button
      type="button"
      onClick={() => setEnabled((prev) => !prev)}
      aria-pressed={enabled}
      className={`relative h-6 w-11 rounded-full transition-colors ${
        enabled ? "bg-brand" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-hardbg transition-transform ${
          enabled ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  )
}