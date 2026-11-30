export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 86" aria-hidden="true" fill="currentColor">
      <polygon points="49,31 73,31 84,15 60,15" />
      <rect x="22" y="34" width="24" height="24" />
      <rect x="49" y="34" width="24" height="24" />
      <polygon points="22,61 46,61 35,77 11,77" />
    </svg>
  );
}
