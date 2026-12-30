export function Splash() {
  return (
    <main className="splash">
      <h1 aria-label="Too Small?">T<span>o</span><span>o</span> Small?</h1>
      {/* Decorative only. A measurement needs the card setup. */}
      <svg width="296" height="296" aria-hidden="true">
        <circle cx="148" cy="148" r="136" fill="none" stroke="var(--red)" strokeWidth="24" />
      </svg>
    </main>
  )
}
