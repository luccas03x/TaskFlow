/** Logo do TaskFlow: um check saindo de uma "onda" de fluxo. */
export function Logo({ tamanho = 40 }: Readonly<{ tamanho?: number }>) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#4f46e5" />
      <path
        d="M11 29.5c4.5 0 6-3 9-3s4.5 3 9 3 6-3 8-3"
        fill="none"
        stroke="#a5b4fc"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="m15 18.5 5.5 5.5L33 11.5"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
