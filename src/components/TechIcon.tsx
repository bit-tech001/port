import type { SVGProps } from 'react';

interface TechIconProps extends SVGProps<SVGSVGElement> {
  name: string;
  size?: number;
}

/**
 * Crisp monochrome/currentColor SVG icons for technologies in Bitu Pathakk's stack.
 * Inherits currentColor so every Card Theme (light & dark) maintains crisp contrast.
 */
export function TechIcon({ name, size = 15, className = '', ...props }: TechIconProps) {
  const key = name.toLowerCase().trim();

  const svgProps: SVGProps<SVGSVGElement> = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: `shrink-0 ${className}`,
    'aria-hidden': true,
    ...props,
  };

  // React / React.js
  if (key.includes('react')) {
    return (
      <svg {...svgProps}>
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  // Next.js
  if (key.includes('next')) {
    return (
      <svg {...svgProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 16V8.5l7.8 10" />
        <path d="M15.5 8.5v4.8" />
      </svg>
    );
  }

  // JavaScript
  if (key === 'javascript' || key === 'js') {
    return (
      <svg {...svgProps}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M10 10.5v4.5a1.5 1.5 0 0 1-3 0" />
        <path d="M16.5 10.8a1.6 1.6 0 0 0-2.6-.3c-.7.6-.5 1.6.4 2l1.2.5c1 .4 1.2 1.5.4 2.1a1.8 1.8 0 0 1-2.5-.2" />
      </svg>
    );
  }

  // Tailwind CSS
  if (key.includes('tailwind')) {
    return (
      <svg {...svgProps}>
        <path d="M6.5 10.5c1-2.8 3-4.2 5.5-4.2 3.3 0 3.7 2.5 5.4 3 1.2.3 2.2-.1 3.1-1.3-1 2.8-3 4.2-5.5 4.2-3.3 0-3.7-2.5-5.4-3-1.2-.3-2.2.1-3.1 1.3Z" />
        <path d="M3.5 16.5c1-2.8 3-4.2 5.5-4.2 3.3 0 3.7 2.5 5.4 3 1.2.3 2.2-.1 3.1-1.3-1 2.8-3 4.2-5.5 4.2-3.3 0-3.7-2.5-5.4-3-1.2-.3-2.2.1-3.1 1.3Z" />
      </svg>
    );
  }

  // HTML5 / CSS3
  if (key.includes('html') || key.includes('css') || key.includes('responsive')) {
    return (
      <svg {...svgProps}>
        <path d="M4.5 4h15l-1.4 13.5L12 20l-6.1-2.5L4.5 4Z" />
        <path d="M8.5 9h7l-.4 4.5-3.1 1-3.1-1-.1-1.5" />
      </svg>
    );
  }

  // Node.js / Express.js
  if (key.includes('node') || key.includes('express')) {
    return (
      <svg {...svgProps}>
        <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" />
        <path d="M9.5 14.5v-5l5 5v-5" />
      </svg>
    );
  }

  // Spring Boot / Spring AI
  if (key.includes('spring')) {
    return (
      <svg {...svgProps}>
        <path d="M19.5 4.5c-5.5 0-11 2.4-13.6 7.4-1.4 2.7-.8 5.9 1.6 7.5 3.1 2.1 8 1 10.6-3 1.6-2.4 2-6.5 1.4-11.9Z" />
        <path d="M7.5 18.5c2.2-2.6 5.2-5 9.2-7.2" />
      </svg>
    );
  }

  // Java
  if (key === 'java') {
    return (
      <svg {...svgProps}>
        <path d="M5 12h11v4a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5v-4Z" />
        <path d="M16 13h2a2 2 0 0 1 0 4h-2" />
        <path d="M8.5 8.5c0-1.5 1.5-2 1.5-3.5" />
        <path d="M12.5 8.5c0-1.5 1.5-2 1.5-3.5" />
      </svg>
    );
  }

  // Python
  if (key.includes('python')) {
    return (
      <svg {...svgProps}>
        <path d="M12 3c-3.2 0-3.5 1.4-3.5 3v2h5v1H7.5c-2.2 0-3.5 1.5-3.5 4s1.3 4 3.5 4H9v-2.2c0-1.8 1.5-3.3 3.3-3.3h3.2c1.4 0 2.5-1.1 2.5-2.5V6c0-1.6-1.3-3-6-3Z" />
        <path d="M12 21c3.2 0 3.5-1.4 3.5-3v-2h-5v-1h6c2.2 0 3.5-1.5 3.5-4s-1.3-4-3.5-4H15v2.2c0 1.8-1.5 3.3-3.3 3.3H8.5C7.1 12.5 6 13.6 6 15v3c0 1.6 1.3 3 6 3Z" />
      </svg>
    );
  }

  // C / C++
  if (key === 'c' || key === 'c++') {
    return (
      <svg {...svgProps}>
        <path d="M12 3 19.8 7.5v9L12 21l-7.8-4.5v-9L12 3Z" />
        <path d="M13.5 9.2a3.5 3.5 0 1 0 0 5.6" />
        {key === 'c++' && <path d="M15.8 12h2.8M17.2 10.6v2.8" />}
      </svg>
    );
  }

  // Databases: PostgreSQL, MySQL, MongoDB, SQL
  if (
    key.includes('postgres') ||
    key.includes('mysql') ||
    key.includes('mongo') ||
    key.includes('sql') ||
    key.includes('database')
  ) {
    return (
      <svg {...svgProps}>
        <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
        <path d="M5 5.5v6.5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5.5" />
        <path d="M5 12v6.5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V12" />
      </svg>
    );
  }

  // AI / RAG / LangChain / Prompt Engineering
  if (
    key.includes('rag') ||
    key.includes('langchain') ||
    key.includes('prompt') ||
    key.includes('ai')
  ) {
    return (
      <svg {...svgProps}>
        <path d="M12 3.5 14 9l5.5 2-5.5 2-2 5.5L10 13l-5.5-2L10 9l2-5.5Z" />
        <path d="M18.5 16.5v3M17 18h3" />
      </svg>
    );
  }

  // Docker
  if (key.includes('docker')) {
    return (
      <svg {...svgProps}>
        <rect x="6" y="9" width="3" height="3" rx="0.5" />
        <rect x="10" y="9" width="3" height="3" rx="0.5" />
        <rect x="14" y="9" width="3" height="3" rx="0.5" />
        <rect x="10" y="5.5" width="3" height="3" rx="0.5" />
        <path d="M3 13.5h15.5c1.5 0 2.5-.8 3-2-.7-.2-1.4-.1-2 .3-.3-1.4-1.1-2.3-1.1-2.3s-.9 1.2-.5 2.5H3c0 4 3.1 7 7.5 7 4.9 0 8.5-3.2 9.5-7.5" />
      </svg>
    );
  }

  // Git & GitHub
  if (key.includes('git')) {
    return (
      <svg {...svgProps}>
        <circle cx="6.5" cy="6" r="2.2" />
        <circle cx="6.5" cy="18" r="2.2" />
        <circle cx="17.5" cy="9" r="2.2" />
        <path d="M6.5 8.2v7.6" />
        <path d="M17.5 11.2c0 3.2-2.2 4.3-6.5 4.3H8.7" />
      </svg>
    );
  }

  // REST APIs / Postman / API
  if (key.includes('rest') || key.includes('postman') || key.includes('api')) {
    return (
      <svg {...svgProps}>
        <path d="M8 7 3.5 12 8 17" />
        <path d="m16 7 4.5 5-4.5 5" />
        <path d="m13.5 5.5-3 13" />
      </svg>
    );
  }

  // Auth / Admin Panel
  if (key.includes('auth') || key.includes('admin')) {
    return (
      <svg {...svgProps}>
        <path d="M12 3.2 5 6.2v5.4c0 4.6 3 8.5 7 9.7 4-1.2 7-5.1 7-9.7V6.2l-7-3Z" />
        <path d="m9.5 12 1.8 1.8 3.5-3.6" />
      </svg>
    );
  }

  // IDE / DSA & OOP / Fallback Code Terminal Icon
  return (
    <svg {...svgProps}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="m8 10 2.5 2L8 14" />
      <path d="M12.5 14h3.5" />
    </svg>
  );
}
