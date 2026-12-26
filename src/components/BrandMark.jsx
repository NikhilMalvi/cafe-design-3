export default function BrandMark({ className = 'w-7 h-7', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="15.5" stroke={color} strokeWidth="2" />
      <path
        d="M18 6.5C14.2 11.4 14.2 24.6 18 29.5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="18" cy="18" r="3" fill={color} />
    </svg>
  );
}
