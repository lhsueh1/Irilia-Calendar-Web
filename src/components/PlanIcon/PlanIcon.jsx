// Plan type icons, drawn in the Irilia Calendar app's line style.
const paths = {
  home: (
    <>
      <path d="M3.5 11L12 4l8.5 7" />
      <path d="M5.5 9.5V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </>
  ),
  out: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  todo: (
    <>
      <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
      <path d="M8 9l1.6 1.6L12.5 7.7" />
      <path d="M8 15l1.6 1.6 2.9-2.9" />
      <path d="M15 9.5h2M15 15.5h2" />
    </>
  ),
  unsure: (
    <g transform="translate(-2.1 -2.1) scale(1.18)">
      <path d="M9.3 6h5.4c1.3 0 1.9 1.5 1 2.4l-2.7 2.8a1.4 1.4 0 0 1-2 0L8.3 8.4c-.9-.9-.3-2.4 1-2.4z" fill="currentColor" />
      <path d="M12 11.5v3" />
      <path d="M12 14.5c0 2.3-1.7 3.8-4 3.8s-4-1.5-4-3.6" />
      <path d="M12 14.5c0 2.3 1.7 3.8 4 3.8s4-1.5 4-3.6" />
    </g>
  ),
  cart: (
    <>
      <path d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6" />
      <circle cx="9.5" cy="19.5" r="1.3" />
      <circle cx="17" cy="19.5" r="1.3" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 19.5c.6-3.3 3-5.2 6-5.2s5.4 1.9 6 5.2" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16.5 14.4c2.5.2 4.1 1.9 4.5 4.6" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.3 0 2-.8 2-1.8 0-1.2-1-1.5-1-2.7 0-1 .8-1.5 1.8-1.5H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3z" />
      <circle cx="7.5" cy="11" r="1.1" fill="currentColor" />
      <circle cx="10" cy="7" r="1.1" fill="currentColor" />
      <circle cx="15" cy="7.2" r="1.1" fill="currentColor" />
    </>
  ),
}

function PlanIcon({ type, size = 24, className, style }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      {paths[type]}
    </svg>
  )
}

export default PlanIcon
