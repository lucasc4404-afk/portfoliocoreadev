import React from 'react';

/**
 * Conjunto autoral de 16 ícones tech em estilo pixel art (grid 16x16),
 * além dos ícones oficiais de GitHub e LinkedIn exclusivos para links.
 */

const baseSvgProps = {
  viewBox: '0 0 16 16',
  shapeRendering: 'crispEdges',
  'aria-hidden': 'true',
  focusable: 'false',
};

export function PixelIcon({ name, size = 24, className = '' }) {
  const props = {
    ...baseSvgProps,
    width: size,
    height: size,
    className,
  };

  switch (name) {
    case 'terminal':
      return (
        <svg {...props}>
          <rect x="1" y="2" width="14" height="12" fill="#1E222A" stroke="#F5A623" strokeWidth="1" />
          <rect x="2" y="3" width="12" height="2" fill="#F5A623" />
          <rect x="4" y="7" width="1" height="1" fill="#22C55E" />
          <rect x="5" y="8" width="1" height="1" fill="#22C55E" />
          <rect x="6" y="9" width="1" height="1" fill="#22C55E" />
          <rect x="5" y="10" width="1" height="1" fill="#22C55E" />
          <rect x="4" y="11" width="1" height="1" fill="#22C55E" />
          <rect x="8" y="11" width="4" height="1" fill="#F2F4F8" />
        </svg>
      );

    case 'chip':
      return (
        <svg {...props}>
          <rect x="5" y="1" width="1" height="2" fill="#F5A623" />
          <rect x="8" y="1" width="1" height="2" fill="#F5A623" />
          <rect x="10" y="1" width="1" height="2" fill="#F5A623" />
          <rect x="5" y="13" width="1" height="2" fill="#F5A623" />
          <rect x="8" y="13" width="1" height="2" fill="#F5A623" />
          <rect x="10" y="13" width="1" height="2" fill="#F5A623" />
          <rect x="1" y="5" width="2" height="1" fill="#F5A623" />
          <rect x="1" y="8" width="2" height="1" fill="#F5A623" />
          <rect x="1" y="10" width="2" height="1" fill="#F5A623" />
          <rect x="13" y="5" width="2" height="1" fill="#F5A623" />
          <rect x="13" y="8" width="2" height="1" fill="#F5A623" />
          <rect x="13" y="10" width="2" height="1" fill="#F5A623" />
          <rect x="3" y="3" width="10" height="10" fill="#1E222A" />
          <rect x="4" y="4" width="8" height="8" fill="#2C313D" />
          <rect x="6" y="6" width="4" height="4" fill="#22C55E" />
          <rect x="7" y="7" width="2" height="2" fill="#0B0C0E" />
        </svg>
      );

    case 'circuit':
      return (
        <svg {...props}>
          <rect x="1" y="1" width="14" height="14" fill="#16221B" />
          <rect x="2" y="2" width="12" height="12" fill="none" stroke="#22C55E" strokeWidth="1" />
          <rect x="3" y="4" width="5" height="1" fill="#22C55E" />
          <rect x="8" y="4" width="1" height="4" fill="#22C55E" />
          <rect x="8" y="8" width="4" height="1" fill="#22C55E" />
          <rect x="4" y="10" width="6" height="1" fill="#F5A623" />
          <rect x="3" y="3" width="2" height="2" fill="#F5A623" />
          <rect x="11" y="7" width="2" height="2" fill="#F5A623" />
          <rect x="9" y="9" width="2" height="2" fill="#22C55E" />
        </svg>
      );

    case 'router':
      return (
        <svg {...props}>
          <rect x="3" y="2" width="1" height="6" fill="#B4BDCB" />
          <rect x="12" y="2" width="1" height="6" fill="#B4BDCB" />
          <rect x="3" y="1" width="1" height="1" fill="#F5A623" />
          <rect x="12" y="1" width="1" height="1" fill="#F5A623" />
          <rect x="2" y="8" width="12" height="5" fill="#1E222A" />
          <rect x="2" y="8" width="12" height="1" fill="#B4BDCB" />
          <rect x="4" y="10" width="1" height="1" fill="#22C55E" />
          <rect x="6" y="10" width="1" height="1" fill="#22C55E" />
          <rect x="8" y="10" width="1" height="1" fill="#F5A623" />
          <rect x="10" y="10" width="2" height="1" fill="#848E9E" />
        </svg>
      );

    case 'wifi':
      return (
        <svg {...props}>
          <rect x="4" y="3" width="8" height="1" fill="#F5A623" />
          <rect x="2" y="4" width="2" height="1" fill="#F5A623" />
          <rect x="12" y="4" width="2" height="1" fill="#F5A623" />
          <rect x="5" y="6" width="6" height="1" fill="#22C55E" />
          <rect x="4" y="7" width="1" height="1" fill="#22C55E" />
          <rect x="11" y="7" width="1" height="1" fill="#22C55E" />
          <rect x="6" y="9" width="4" height="1" fill="#F2F4F8" />
          <rect x="7" y="12" width="2" height="2" fill="#F5A623" />
        </svg>
      );

    case 'iotSensor':
      return (
        <svg {...props}>
          <rect x="7" y="2" width="2" height="1" fill="#22C55E" />
          <rect x="5" y="4" width="6" height="1" fill="#22C55E" />
          <rect x="6" y="6" width="4" height="4" fill="#F5A623" />
          <rect x="7" y="7" width="2" height="2" fill="#0B0C0E" />
          <rect x="7" y="10" width="2" height="4" fill="#B4BDCB" />
          <rect x="5" y="13" width="6" height="1" fill="#B4BDCB" />
          <rect x="3" y="7" width="1" height="2" fill="#22C55E" />
          <rect x="12" y="7" width="1" height="2" fill="#22C55E" />
        </svg>
      );

    case 'shield':
      return (
        <svg {...props}>
          <rect x="3" y="2" width="10" height="2" fill="#F5A623" />
          <rect x="2" y="4" width="12" height="5" fill="#1E222A" />
          <rect x="2" y="4" width="1" height="5" fill="#F5A623" />
          <rect x="13" y="4" width="1" height="5" fill="#F5A623" />
          <rect x="3" y="9" width="10" height="2" fill="#1E222A" />
          <rect x="3" y="9" width="1" height="2" fill="#F5A623" />
          <rect x="12" y="9" width="1" height="2" fill="#F5A623" />
          <rect x="4" y="11" width="8" height="2" fill="#1E222A" />
          <rect x="4" y="11" width="1" height="2" fill="#F5A623" />
          <rect x="11" y="11" width="1" height="2" fill="#F5A623" />
          <rect x="6" y="13" width="4" height="1" fill="#F5A623" />
          <rect x="7" y="5" width="2" height="5" fill="#22C55E" />
          <rect x="5" y="7" width="6" height="1" fill="#22C55E" />
        </svg>
      );

    case 'braces':
      return (
        <svg {...props}>
          <rect x="4" y="2" width="2" height="1" fill="#F5A623" />
          <rect x="3" y="3" width="1" height="4" fill="#F5A623" />
          <rect x="2" y="7" width="1" height="2" fill="#F5A623" />
          <rect x="3" y="9" width="1" height="4" fill="#F5A623" />
          <rect x="4" y="13" width="2" height="1" fill="#F5A623" />
          <rect x="10" y="2" width="2" height="1" fill="#F5A623" />
          <rect x="12" y="3" width="1" height="4" fill="#F5A623" />
          <rect x="13" y="7" width="1" height="2" fill="#F5A623" />
          <rect x="12" y="9" width="1" height="4" fill="#F5A623" />
          <rect x="10" y="13" width="2" height="1" fill="#F5A623" />
          <rect x="7" y="7" width="2" height="2" fill="#22C55E" />
        </svg>
      );

    case 'gitBranch':
      return (
        <svg {...props}>
          <rect x="3" y="2" width="3" height="3" fill="#F5A623" />
          <rect x="4" y="5" width="1" height="6" fill="#B4BDCB" />
          <rect x="3" y="11" width="3" height="3" fill="#22C55E" />
          <rect x="10" y="3" width="3" height="3" fill="#F5A623" />
          <rect x="11" y="6" width="1" height="3" fill="#B4BDCB" />
          <rect x="5" y="9" width="6" height="1" fill="#B4BDCB" />
        </svg>
      );

    case 'aiBot':
      return (
        <svg {...props}>
          <rect x="7" y="1" width="2" height="2" fill="#F5A623" />
          <rect x="3" y="3" width="10" height="9" fill="#1E222A" />
          <rect x="3" y="3" width="10" height="1" fill="#B4BDCB" />
          <rect x="2" y="6" width="1" height="3" fill="#F5A623" />
          <rect x="13" y="6" width="1" height="3" fill="#F5A623" />
          <rect x="4" y="5" width="8" height="3" fill="#0B0C0E" />
          <rect x="5" y="6" width="2" height="1" fill="#22C55E" />
          <rect x="9" y="6" width="2" height="1" fill="#22C55E" />
          <rect x="5" y="9" width="6" height="1" fill="#F5A623" />
          <rect x="5" y="12" width="6" height="2" fill="#848E9E" />
        </svg>
      );

    case 'promptBubble':
      return (
        <svg {...props}>
          <rect x="2" y="2" width="12" height="8" fill="#1E222A" />
          <rect x="2" y="2" width="12" height="1" fill="#F5A623" />
          <rect x="2" y="2" width="1" height="8" fill="#F5A623" />
          <rect x="13" y="2" width="1" height="8" fill="#F5A623" />
          <rect x="5" y="10" width="9" height="1" fill="#F5A623" />
          <rect x="3" y="10" width="2" height="3" fill="#F5A623" />
          <rect x="4" y="5" width="5" height="1" fill="#F2F4F8" />
          <rect x="4" y="7" width="3" height="1" fill="#22C55E" />
          <rect x="8" y="7" width="1" height="1" fill="#F5A623" />
        </svg>
      );

    case 'cursor':
      return (
        <svg {...props}>
          <rect x="3" y="2" width="1" height="11" fill="#F2F4F8" />
          <rect x="4" y="3" width="1" height="9" fill="#F2F4F8" />
          <rect x="5" y="4" width="1" height="7" fill="#F2F4F8" />
          <rect x="6" y="5" width="1" height="5" fill="#F2F4F8" />
          <rect x="7" y="6" width="1" height="4" fill="#F2F4F8" />
          <rect x="8" y="7" width="1" height="3" fill="#F2F4F8" />
          <rect x="9" y="8" width="2" height="2" fill="#F2F4F8" />
          <rect x="7" y="10" width="2" height="3" fill="#F5A623" />
          <rect x="8" y="12" width="2" height="2" fill="#F5A623" />
        </svg>
      );

    case 'folder':
      return (
        <svg {...props}>
          <rect x="2" y="3" width="5" height="2" fill="#F5A623" />
          <rect x="2" y="5" width="12" height="8" fill="#D98B14" />
          <rect x="2" y="6" width="12" height="1" fill="#FFB940" />
          <rect x="3" y="7" width="10" height="5" fill="#F5A623" />
        </svg>
      );

    case 'floppy':
      return (
        <svg {...props}>
          <rect x="2" y="2" width="11" height="12" fill="#2C313D" />
          <rect x="13" y="3" width="1" height="11" fill="#2C313D" />
          <rect x="4" y="2" width="7" height="4" fill="#B4BDCB" />
          <rect x="8" y="3" width="2" height="2" fill="#1E222A" />
          <rect x="4" y="8" width="8" height="5" fill="#F2F4F8" />
          <rect x="5" y="9" width="6" height="1" fill="#E5484D" />
          <rect x="5" y="11" width="4" height="1" fill="#848E9E" />
        </svg>
      );

    case 'headset':
      return (
        <svg {...props}>
          <rect x="4" y="2" width="8" height="2" fill="#B4BDCB" />
          <rect x="3" y="4" width="2" height="4" fill="#B4BDCB" />
          <rect x="11" y="4" width="2" height="4" fill="#B4BDCB" />
          <rect x="2" y="7" width="3" height="4" fill="#F5A623" />
          <rect x="11" y="7" width="3" height="4" fill="#F5A623" />
          <rect x="4" y="11" width="1" height="2" fill="#848E9E" />
          <rect x="5" y="12" width="4" height="1" fill="#22C55E" />
        </svg>
      );

    case 'gamepad':
    default:
      return (
        <svg {...props}>
          <rect x="2" y="5" width="12" height="6" fill="#2C313D" />
          <rect x="1" y="7" width="2" height="5" fill="#2C313D" />
          <rect x="13" y="7" width="2" height="5" fill="#2C313D" />
          <rect x="4" y="6" width="1" height="4" fill="#F2F4F8" />
          <rect x="3" y="7" width="3" height="2" fill="#F2F4F8" />
          <rect x="10" y="7" width="1" height="1" fill="#E5484D" />
          <rect x="12" y="6" width="1" height="1" fill="#22C55E" />
          <rect x="12" y="8" width="1" height="1" fill="#F5A623" />
          <rect x="7" y="8" width="2" height="1" fill="#848E9E" />
        </svg>
      );
  }
}

export function GitHubIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.09.73-.24.73-.53v-1.85c-3.03.66-3.67-1.45-3.67-1.45-.5-1.26-1.21-1.6-1.21-1.6-.99-.68.07-.67.07-.67 1.09.08 1.67 1.12 1.67 1.12.97 1.66 2.54 1.18 3.16.9.1-.7.38-1.18.69-1.45-2.42-.27-4.96-1.21-4.96-5.38 0-1.19.42-2.16 1.12-2.92-.11-.28-.49-1.39.11-2.89 0 0 .92-.29 3 .11a10.4 10.4 0 0 1 5.5 0c2.08-.4 3-.11 3-.11.6 1.5.22 2.61.11 2.89.7.76 1.12 1.73 1.12 2.92 0 4.18-2.55 5.1-4.98 5.37.39.34.74 1.01.74 2.04v3.02c0 .29.19.63.74.53A11 11 0 0 0 12 1.27" />
    </svg>
  );
}

export function LinkedInIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}
