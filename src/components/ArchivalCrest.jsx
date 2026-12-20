export default function ArchivalCrest({ className = 'w-14 h-14' }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="36" stroke="#991b1b" strokeWidth="2" strokeDasharray="3 3" />
      <circle cx="40" cy="40" r="30" stroke="#991b1b" strokeWidth="1.5" />
      {/* Open archival codex / paper silhouette */}
      <path
        d="M20 28C26 25 34 26 40 31C46 26 54 25 60 28V54C54 51 46 52 40 56C34 52 26 51 20 54V28Z"
        fill="#fffaf9"
        stroke="#991b1b"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M40 31V56" stroke="#991b1b" strokeWidth="2" />
      {/* Key / quill axis symbolizing open access */}
      <path d="M40 16V27" stroke="#991b1b" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="40" cy="14" r="3.2" fill="#991b1b" />
      <path d="M26 36H34M26 42H34M46 36H54M46 42H54" stroke="#991b1b" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
