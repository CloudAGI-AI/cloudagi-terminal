/** The CloudAGI mark: an open ring, and the person who closes it. */
export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M25.2 8.2A12 12 0 1 0 25.2 23.8" fill="none" stroke="currentColor" strokeWidth="6" />
      <circle cx="26.5" cy="16" r="4.5" fill="var(--signal)" />
    </svg>
  );
}
