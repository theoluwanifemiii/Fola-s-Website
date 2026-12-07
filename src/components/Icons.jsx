const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const ArrowDown = ({ size = 14 }) => (
  <svg width={size} height={size} {...base}><path d="M12 5v14M6 13l6 6 6-6" /></svg>
);

export const ArrowRight = ({ size = 56 }) => (
  <svg width={size} height={size} {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export const Phone = ({ size = 20 }) => (
  <svg width={size} height={size} {...base}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const Mail = ({ size = 20 }) => (
  <svg width={size} height={size} {...base}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export const Instagram = ({ size = 20 }) => (
  <svg width={size} height={size} {...base}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </svg>
);

export const Coffee = ({ size = 20 }) => (
  <svg width={size} height={size} {...base}>
    <path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8zM6 2v2M10 2v2M14 2v2" />
  </svg>
);

// Brand marks are solid shapes, so they use fill instead of the stroke style above.
const brand = { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true };

export const LinkedIn = ({ size = 20 }) => (
  <svg width={size} height={size} {...brand}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export const XLogo = ({ size = 20 }) => (
  <svg width={size} height={size} {...brand}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

export const Medium = ({ size = 20 }) => (
  <svg width={size} height={size} {...brand}>
    <ellipse cx="6.77" cy="12" rx="6.77" ry="6.82" />
    <ellipse cx="17.58" cy="12" rx="3.38" ry="6.42" />
    <ellipse cx="22.81" cy="12" rx="1.19" ry="5.75" />
  </svg>
);
