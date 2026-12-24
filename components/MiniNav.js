'use client';

import { useEffect, useState } from 'react';
import { nav } from '@/lib/content';

const [firstName, surname] = nav.brand.split(' ');

export default function MiniNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.65);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="mini-nav"
      style={{
        position: 'fixed',
        width: 'max-content',
        whiteSpace: 'nowrap',
        top: 18,
        left: '50%',
        transform: `translateX(-50%) translateY(${visible ? '0px' : '-12px'})`,
        zIndex: 60,
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(15,23,42,0.85)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(148,163,184,0.25)',
        borderRadius: 999,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.4s ease, transform 0.4s ease',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <a
        href="#top"
        aria-label={nav.brand}
        className="nav-link mini-nav-brand"
        style={{
          fontFamily: 'var(--font-ibm-plex-mono), monospace',
          fontSize: 11.5,
          color: '#94A3B8',
          borderRadius: 999,
        }}
      >
        {firstName}
        <span className="mini-nav-surname">&nbsp;{surname}</span>
      </a>
      {nav.items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="nav-link"
          style={{
            fontFamily: 'var(--font-ibm-plex-mono), monospace',
            fontSize: 11.5,
            color: '#CBD5E1',
            borderRadius: 999,
          }}
        >
          {item.label}
        </a>
      ))}
      <a
        href={nav.cta.href}
        className="mini-cta"
        style={{
          fontFamily: 'var(--font-ibm-plex-mono), monospace',
          fontSize: 11.5,
          color: '#fff',
          background: '#2563EB',
          borderRadius: 999,
          fontWeight: 600,
          transition: 'background-color 0.2s ease',
        }}
      >
        {nav.cta.label}
      </a>
    </div>
  );
}
