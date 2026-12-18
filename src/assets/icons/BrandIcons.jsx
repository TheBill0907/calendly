import React from 'react';

export function CalendlyLogo({ light = false, showWordmark = true, className = '' }) {
  const wordColor = light ? '#FCFBF8' : '#0B0D0F';
  return (
    <span
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}
    >
      <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="calCircleGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6AB0FF" />
            <stop offset="1" stopColor="#2673D9" />
          </linearGradient>
        </defs>
        <circle
          cx="18"
          cy="18"
          r="16"
          stroke="url(#calCircleGrad)"
          strokeWidth="2.8"
          fill={light ? 'rgba(255,255,255,0.08)' : '#FFFFFF'}
        />
        <circle cx="18" cy="18" r="10.5" stroke="url(#calCircleGrad)" strokeWidth="2.6" />
        <path
          d="M21.4 14.6A4.8 4.8 0 1 0 21.4 21.4"
          stroke="url(#calCircleGrad)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      {showWordmark && (
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Geist', sans-serif",
            fontWeight: 700,
            fontSize: '21px',
            letterSpacing: '-0.03em',
            color: wordColor,
            lineHeight: 1,
          }}
        >
          Calendly
        </span>
      )}
    </span>
  );
}

export function GoogleIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

export function MicrosoftIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="9.2" height="9.2" fill="#F25022" />
      <rect x="12.8" y="2" width="9.2" height="9.2" fill="#7FBA00" />
      <rect x="2" y="12.8" width="9.2" height="9.2" fill="#00A4EF" />
      <rect x="12.8" y="12.8" width="9.2" height="9.2" fill="#FFB900" />
    </svg>
  );
}

export function SchedulingProductIcon({ size = 20, variant = 'badge' }) {
  const bg = variant === 'plain' ? 'transparent' : '#C1DEFE';
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {variant !== 'plain' && <rect width="24" height="24" rx="7" fill={bg} />}
      <path
        d="M7.5 6.5H16.5M7.5 17.5H16.5M8.5 6.5C8.5 9.6 12 10.7 12 12C12 13.3 8.5 14.4 8.5 17.5M15.5 6.5C15.5 9.6 12 10.7 12 12C12 13.3 15.5 14.4 15.5 17.5"
        stroke="#071A31"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NotetakerProductIcon({ size = 20, variant = 'badge' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {variant !== 'plain' && <rect width="24" height="24" rx="7" fill="#EAE3FA" />}
      <path
        d="M7 16.5C7 10.8 11.2 7 17 7C17 12.8 13.2 17 7.5 17M7 17L13 11"
        stroke="#4D3589"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PaymentsProductIcon({ size = 20, variant = 'badge' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {variant !== 'plain' && <rect width="24" height="24" rx="7" fill="#BAF0EC" />}
      <rect x="5.5" y="7.5" width="13" height="9" rx="2" stroke="#071A31" strokeWidth="1.7" />
      <path d="M5.5 10.8H18.5" stroke="#071A31" strokeWidth="1.7" />
      <path d="M8.5 13.8H11.5" stroke="#071A31" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function ContactsProductIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="7" fill="#DBEE9F" />
      <circle cx="12" cy="9.5" r="2.4" stroke="#343C17" strokeWidth="1.7" />
      <path d="M7.5 17C8.2 14.8 9.9 13.8 12 13.8C14.1 13.8 15.8 14.8 16.5 17" stroke="#343C17" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function CallieProductIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="7" fill="#FFD39D" />
      <path
        d="M12 6.5L13.4 10.6L17.5 12L13.4 13.4L12 17.5L10.6 13.4L6.5 12L10.6 10.6L12 6.5Z"
        stroke="#5D3E20"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronDownIcon({ size = 14, rotated = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      style={{
        transform: rotated ? 'rotate(180deg)' : 'rotate(0deg)',
        transition: 'transform 180ms ease',
      }}
    >
      <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ClockIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 4.8V8L10.2 9.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function VideoIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="8.5" height="8" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 6.8L14 4.8V11.2L10.5 9.2V6.8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function GlobeIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.5 8H13.5M8 2C9.7 3.8 10.5 5.8 10.5 8C10.5 10.2 9.7 12.2 8 14C6.3 12.2 5.5 10.2 5.5 8C5.5 5.8 6.3 3.8 8 2Z" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function CloseIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function MenuIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}
