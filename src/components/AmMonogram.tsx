interface AmMonogramProps {
  size?: number;
  variant?: 'dark' | 'light';
  className?: string;
}

export function AmMonogram({ size = 28, variant = 'dark', className = '' }: AmMonogramProps) {
  const isDark = variant === 'dark';
  const bg = isDark ? '#171614' : '#F3EFE6';
  const stroke = isDark ? '#F3EFE6' : '#171614';
  const border = isDark ? 'rgba(23, 22, 20, 0.25)' : 'rgba(243, 239, 230, 0.28)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="0.5" y="0.5" width="31" height="31" rx="2" fill={bg} stroke={border} />
      <path
        d="M4.5 23L9.25 9.5L14 23M6.3 18.2H12.2"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M16.5 23V9.5L21.25 17L26 9.5V23"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <circle cx="27.2" cy="5.8" r="1.8" fill="#B83A28" />
    </svg>
  );
}
