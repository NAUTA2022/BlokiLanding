export function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path
        fill="#fff"
        d="M16 4C9.4 4 4 9.4 4 16c0 2.2.6 4.3 1.7 6.1L4 28l6.1-1.6A11.9 11.9 0 0 0 16 28c6.6 0 12-5.4 12-12S22.6 4 16 4Z"
      />
      <path
        fill="#25D366"
        d="M16 5.3C10.1 5.3 5.3 10.1 5.3 16c0 1.9.5 3.7 1.4 5.3l-1 3.6 3.7-1c1.5.8 3.2 1.3 5 1.3 5.9 0 10.7-4.8 10.7-10.7S21.9 5.3 16 5.3Z"
      />
      <path
        fill="#fff"
        d="M12.6 10.2c-.3-.6-.5-.6-.8-.6h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.3 2.3 3.6 5.7 5 2.8 1.1 3.4.9 4 .8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.4-1.5-.9-.8-1.5-1.8-1.6-2-.2-.3 0-.5.1-.6.1-.2.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.8-1-2.4Z"
      />
    </svg>
  );
}

export function GoogleIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.4a5.5 5.5 0 0 1-2.4 3.6v3h3.8c2.2-2 3.5-5 3.5-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.8-3c-1.1.7-2.5 1.1-4.1 1.1-3.1 0-5.8-2.1-6.7-5H1.4v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.2a7.2 7.2 0 0 1 0-4.6V6.5H1.4a12 12 0 0 0 0 11l3.9-3.3Z" />
      <path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4A12 12 0 0 0 1.4 6.5l3.9 3.1c.9-2.9 3.6-5 6.7-5Z" />
    </svg>
  );
}

export function ExcelIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <rect x="2" y="4" width="20" height="24" rx="2" fill="#1D6F42" />
      <rect x="14" y="4" width="16" height="24" rx="2" fill="#207245" />
      <path fill="#fff" d="m17.3 12 2.3 3.6L22 12h2.4l-3.4 5 3.5 5.1H22l-2.4-3.7-2.4 3.7h-2.4l3.5-5.1-3.4-5z" />
      <path fill="#fff" opacity=".85" d="M2 4h13v24H4a2 2 0 0 1-2-2z" />
      <text x="7.2" y="20.5" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700" fill="#1D6F42">X</text>
    </svg>
  );
}

export function GmailIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 24">
      <rect x="0" y="0" width="32" height="24" rx="3" fill="#fff" />
      <path fill="#EA4335" d="M3 3h26v2.2L16 15 3 5.2Z" />
      <path fill="#4285F4" d="M3 3v18h4V8.5z" />
      <path fill="#34A853" d="M25 3v18h4V8.5z" />
      <path fill="#FBBC05" d="M3 21c0 0 0 0 0 0h4V8.5L3 5.2Z" opacity="0" />
      <path fill="#C5221F" d="M16 15 3 5.2V3l13 10Z" />
      <path fill="#C5221F" d="M16 15 29 5.2V3L16 13Z" />
    </svg>
  );
}

export function CalendarIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <rect x="2" y="4" width="20" height="18" rx="3" fill="#fff" />
      <rect x="2" y="4" width="20" height="5" rx="2" fill="#4285F4" />
      <rect x="5" y="1.5" width="2" height="5" rx="1" fill="#4285F4" />
      <rect x="17" y="1.5" width="2" height="5" rx="1" fill="#4285F4" />
      <rect x="6" y="12" width="3.5" height="3.5" fill="#4285F4" />
      <rect x="14.5" y="12" width="3.5" height="3.5" fill="#34A853" />
      <rect x="6" y="17" width="3.5" height="3.5" fill="#FBBC05" />
      <rect x="14.5" y="17" width="3.5" height="3.5" fill="#EA4335" />
    </svg>
  );
}
