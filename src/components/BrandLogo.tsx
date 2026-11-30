export default function BrandLogo({ className = "size-9" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="24" y="24" width="464" height="464" rx="112" fill="#050505" />
      <circle cx="256" cy="256" r="118" stroke="#6E6E6E" strokeWidth="54" />
      <path
        d="M 256 138 A 118 118 0 0 1 372.85 272.4"
        stroke="#5BB300"
        strokeWidth="54"
        strokeLinecap="round"
      />
      <path
        d="M 372.85 272.4 A 118 118 0 0 1 256 374"
        stroke="#FFFFFF"
        strokeWidth="54"
        strokeLinecap="round"
      />
    </svg>
  );
}
