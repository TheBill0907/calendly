import React from 'react';

export function IntegrationLogo({ id }) {
  switch (id) {
    case 'zoom':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#2D8CFF" />
          <path d="M10 14.5C10 13.4 10.9 12.5 12 12.5H21.5C22.6 12.5 23.5 13.4 23.5 14.5V25.5C23.5 26.1 23 26.5 22.5 26.5H13C11.3 26.5 10 25.2 10 23.5V14.5Z" fill="#FFFFFF" />
          <path d="M24.8 16.8L30 13.6V26.4L24.8 23.2V16.8Z" fill="#FFFFFF" />
        </svg>
      );
    case 'gcal':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <rect x="6" y="6" width="28" height="28" rx="6" fill="#FFFFFF" stroke="#E4E6E9" />
          <path d="M6 12C6 8.7 8.7 6 12 6H28C31.3 6 34 8.7 34 12V14H6V12Z" fill="#4285F4" />
          <path d="M28 34H34V28L28 34Z" fill="#188038" />
          <path d="M6 28V34H12V28H6Z" fill="#FBBC04" />
          <path d="M12 34H28V28H12V34Z" fill="#34A853" />
          <path d="M34 14H28V28H34V14Z" fill="#EA4335" />
          <text x="20" y="25" textAnchor="middle" fill="#4285F4" fontWeight="700" fontSize="11" fontFamily="sans-serif">31</text>
        </svg>
      );
    case 'gmail':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <path d="M7 13.5V28.5C7 29.6 7.9 30.5 9 30.5H12.5V18.8L20 24.4L27.5 18.8V30.5H31C32.1 30.5 33 29.6 33 28.5V13.5L20 23.1L7 13.5Z" fill="#EA4335" />
          <path d="M7 13.5C7 11.4 9.4 10.2 11.1 11.5L12.5 12.6V18.8L7 14.7V13.5Z" fill="#C5221F" />
          <path d="M33 13.5C33 11.4 30.6 10.2 28.9 11.5L27.5 12.6V18.8L33 14.7V13.5Z" fill="#FBBC04" />
          <rect x="7" y="18.5" width="5.5" height="12" rx="1" fill="#4285F4" />
          <rect x="27.5" y="18.5" width="5.5" height="12" rx="1" fill="#34A853" />
        </svg>
      );
    case 'gmeet':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <path d="M8 14C8 12.3 9.3 11 11 11H22V20H8V14Z" fill="#00832D" />
          <path d="M8 20H22V29H11C9.3 29 8 27.7 8 26V20Z" fill="#0066DA" />
          <path d="M22 11L27 16V24L22 29V11Z" fill="#00AC47" />
          <path d="M27 16L33 11.8V28.2L27 24V16Z" fill="#FFBA00" />
          <path d="M22 11H24.5L27 16H22V11Z" fill="#EA4335" />
        </svg>
      );
    case 'salesforce':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <path
            d="M15.8 12C17.4 10.4 19.7 9.6 22.1 10C24.7 10.4 26.8 12.2 27.6 14.6C30.4 14.8 32.6 17.2 32.6 20.1C32.6 23.2 30.1 25.7 27 25.7H12.5C9.5 25.7 7 23.3 7 20.2C7 17.6 8.8 15.3 11.4 14.8C12.3 13.4 13.9 12.3 15.8 12Z"
            fill="#00A1E0"
          />
          <text x="19.8" y="21.5" textAnchor="middle" fill="#FFFFFF" fontSize="6.8" fontWeight="700" fontFamily="sans-serif">cloud</text>
        </svg>
      );
    case 'slack':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <rect x="16.5" y="7" width="3.5" height="9" rx="1.75" fill="#36C5F0" />
          <circle cx="13" cy="14.2" r="1.8" fill="#36C5F0" />
          <rect x="24" y="16.5" width="9" height="3.5" rx="1.75" fill="#2EB67D" />
          <circle cx="25.8" cy="13" r="1.8" fill="#2EB67D" />
          <rect x="20" y="24" width="3.5" height="9" rx="1.75" fill="#ECB22E" />
          <circle cx="27" cy="25.8" r="1.8" fill="#ECB22E" />
          <rect x="7" y="20" width="9" height="3.5" rx="1.75" fill="#E01E5A" />
          <circle cx="14.2" cy="27" r="1.8" fill="#E01E5A" />
        </svg>
      );
    case 'teams':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <circle cx="27" cy="12" r="3" fill="#7B83EB" />
          <circle cx="19" cy="11" r="3.8" fill="#5059C9" />
          <rect x="23" y="16.5" width="9" height="11" rx="3" fill="#7B83EB" />
          <rect x="11" y="16" width="15" height="15" rx="3.5" fill="#5059C9" />
          <rect x="7" y="14" width="12" height="12" rx="2.5" fill="#464EB8" />
          <path d="M10.5 17.5H15.5M13 17.5V23" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'outlook':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <rect x="13" y="8" width="19" height="24" rx="2.5" fill="#0364B8" />
          <path d="M13 15L22.5 21L32 15V29.5C32 30.9 30.9 32 29.5 32H13V15Z" fill="#28A8EA" />
          <rect x="7" y="12" width="14" height="14" rx="2.5" fill="#0078D4" />
          <circle cx="14" cy="19" r="3.6" stroke="#FFFFFF" strokeWidth="1.9" fill="none" />
        </svg>
      );
    case 'chrome':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <circle cx="20" cy="20" r="13" fill="#FBBC05" />
          <path d="M9.2 12.8C11.6 9.3 15.5 7 20 7C25.7 7 30.5 10.7 32.3 15.8H20C17.7 15.8 15.8 17.7 15.8 20L9.2 12.8Z" fill="#EA4335" />
          <path d="M9.2 12.8L15.8 20C15.8 22.3 17.7 24.2 20 24.2L15.3 32.1C10.4 30.2 7 25.5 7 20C7 17.3 7.8 14.9 9.2 12.8Z" fill="#34A853" />
          <circle cx="20" cy="20" r="6" fill="#FFFFFF" />
          <circle cx="20" cy="20" r="4.4" fill="#4285F4" />
        </svg>
      );
    case 'openai':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <circle cx="20" cy="20" r="13.5" fill="#0B0D0F" />
          <path
            d="M20 11.5C22.4 11.5 24.3 13 24.8 15.1C26.9 15.7 28.3 17.6 28.1 19.9C28.4 22.1 27.1 24.3 24.9 25.1C24.2 27.2 22.2 28.6 19.9 28.5C17.6 28.6 15.6 27.2 15 25.1C12.9 24.4 11.6 22.3 11.9 20C11.6 17.8 12.9 15.7 15.1 15C15.7 12.9 17.7 11.5 20 11.5Z"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            fill="none"
          />
          <circle cx="20" cy="20" r="3" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
        </svg>
      );
    case 'claude':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#F6EDE4" />
          <path
            d="M20 9V31M9 20H31M12.2 12.2L27.8 27.8M27.8 12.2L12.2 27.8"
            stroke="#D97757"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'hubspot':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <circle cx="21" cy="21" r="6" stroke="#FF7A59" strokeWidth="3" fill="none" />
          <circle cx="21" cy="10" r="2.6" fill="#FF7A59" />
          <circle cx="30" cy="25" r="2.6" fill="#FF7A59" />
          <circle cx="11" cy="25" r="2.6" fill="#FF7A59" />
          <path d="M21 12.5V15M25.5 23.5L28 24.5M16.5 23.5L13 24.5" stroke="#FF7A59" strokeWidth="2.2" />
        </svg>
      );
    case 'greenhouse':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <circle cx="20" cy="20" r="13" fill="#24A47F" />
          <path d="M16 25C16 18 20 14 25.5 14C25.5 20.5 21.5 25 16 25Z" fill="#FFFFFF" />
          <path d="M15 26L21 20" stroke="#24A47F" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <rect x="7" y="7" width="26" height="26" rx="5" fill="#0A66C2" />
          <circle cx="13.5" cy="14" r="1.8" fill="#FFFFFF" />
          <rect x="12" y="17.5" width="3" height="10" fill="#FFFFFF" />
          <path d="M18 17.5H20.8V19C21.5 17.9 22.8 17.2 24.3 17.2C27 17.2 28.5 19 28.5 22V27.5H25.5V22.5C25.5 20.8 24.7 19.8 23.2 19.8C21.8 19.8 21 20.8 21 22.5V27.5H18V17.5Z" fill="#FFFFFF" />
        </svg>
      );
    case 'stripe':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <rect x="7" y="7" width="26" height="26" rx="6" fill="#635BFF" />
          <text x="20" y="26.5" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="19" fontFamily="sans-serif">S</text>
        </svg>
      );
    case 'paypal':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <path d="M14 10H23C26.5 10 28.5 12 27.8 15.4C27.1 18.8 24.5 20.6 20.9 20.6H17.5L16.2 28H11.5L14 10Z" fill="#003087" />
          <path d="M17.5 14H25C28 14 29.7 15.8 29 18.8C28.4 21.8 26 23.5 22.6 23.5H19.6L18.5 30H14.5L17.5 14Z" fill="#0079C1" opacity="0.88" />
        </svg>
      );
    case 'zapier':
      return (
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#FFF3EE" />
          <path d="M20 9V31M9 20H31M12.5 12.5L27.5 27.5M27.5 12.5L12.5 27.5" stroke="#FF4F00" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="20" cy="20" r="3.2" fill="#FFF3EE" />
        </svg>
      );
    default:
      return null;
  }
}
