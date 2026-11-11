type toggleDetails = {
  type: "button" | "submit" | "reset";
  onClick: () => void;
  ariaPressed?: boolean;
  'aria-checked'?: boolean;
  disabled: boolean;
  role: string;
};

export default function Toggle({
  enabled,
  toggleDetails,
}: {
  enabled: boolean;
  toggleDetails: toggleDetails;
}) {
  return (
    <button
      type={toggleDetails.type}
      onClick={toggleDetails.onClick}
      aria-pressed={toggleDetails.ariaPressed ? toggleDetails.ariaPressed : undefined}
      aria-checked={toggleDetails['aria-checked'] ? toggleDetails['aria-checked'] : undefined}
      disabled={toggleDetails.disabled}
      role={toggleDetails.role}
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
  );
}
