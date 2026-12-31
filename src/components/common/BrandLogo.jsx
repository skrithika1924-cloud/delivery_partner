import React from 'react';

export function BrandLogo({ dark = false, size = 'md' }) {
  const imgSize = size === 'sm' ? '34px' : '42px';

  return (
    <span className="d-inline-flex align-items-center gap-2 text-decoration-none">
      <img
        src="/images/oxro-logo.jpg"
        alt="OXRO logo"
        className="rounded-3 shadow-sm object-fit-cover flex-shrink-0"
        style={{
          width: imgSize,
          height: imgSize,
          border: dark ? '1px solid rgba(255,255,255,0.28)' : '1px solid rgba(0, 82, 255, 0.15)',
        }}
      />
      <span
        className={`font-heading fw-extrabold fs-${size === 'sm' ? '5' : '4'} ${
          dark ? 'text-white' : 'text-navy'
        }`}
        style={{ letterSpacing: '-0.03em' }}
      >
        OX<span className="text-orange">RO</span>
      </span>
    </span>
  );
}
