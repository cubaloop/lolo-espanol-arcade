import React from 'react';

interface WhatsAppIconProps {
  href?: string;
  className?: string;
  sizeClass?: string;
}

/**
 * Mandatory Standard: WhatsApp buttons contain ONLY the WhatsApp icon.
 * Zero text, zero phone number written inside the button.
 */
export const WhatsAppIcon: React.FC<WhatsAppIconProps> = ({
  href = 'https://wa.me/971564317976',
  className = '',
  sizeClass = 'w-10 h-10'
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WhatsApp"
    className={`inline-flex items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white shadow-md shadow-[#25D366]/25 transition-transform active:scale-95 hover:scale-105 ${sizeClass} ${className}`}
  >
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.22-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.51-8.41ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.69.97.98-3.6-.23-.37a9.85 9.85 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.82-9.94 9.82Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  </a>
);
