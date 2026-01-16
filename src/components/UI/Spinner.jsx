export default function Spinner() {
  return (
    <svg width="16" height="16" viewBox="0 0 50 50" aria-hidden style={{ display: "block" }}>
      <circle cx="25" cy="25" r="20" stroke="currentColor" strokeWidth="6" fill="none" opacity="0.3" />
      <path d="M25 5 a20 20 0 0 1 0 40" stroke="currentColor" strokeWidth="6" fill="none">
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 25 25"
          to="360 25 25"
          dur="1s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  );
}
