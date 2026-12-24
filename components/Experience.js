'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { experience } from '@/lib/content';

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.22 });

  return (
    <section
      id="experience"
      style={{
        position: 'relative',
        background: '#1E293B',
        padding: 'clamp(80px,10vw,110px) clamp(20px,6vw,80px) clamp(60px,10vw,100px)',
      }}
    >
      <div
        ref={ref}
        style={{
          maxWidth: 920,
          margin: '0 auto',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0px)' : 'translateY(16px)',
          transition: 'opacity 0.9s ease, transform 0.9s ease',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-ibm-plex-mono), monospace',
            fontSize: 11,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#38BDF8',
            marginBottom: 18,
            textAlign: 'center',
          }}
        >
          {experience.step}
        </div>
        <h2
          style={{
            margin: '0 0 48px',
            fontFamily: 'var(--font-bricolage), sans-serif',
            fontWeight: 500,
            fontSize: 'clamp(24px,4vw,38px)',
            lineHeight: 1.25,
            color: '#F1F5F9',
            textAlign: 'center',
          }}
        >
          {experience.heading}
        </h2>

        <ol
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            background: '#111827',
            border: '1px solid #334155',
            borderRadius: 14,
            overflow: 'hidden',
          }}
        >
          {experience.roles.map((role, i) => (
            <li
              key={role.org}
              className="experience-row"
              style={{
                padding: 'clamp(20px,3vw,28px) clamp(18px,3vw,30px)',
                borderTop: i === 0 ? 'none' : '1px solid #334155',
                opacity: isInView ? 1 : 0,
                transition: `opacity 0.8s ease ${(0.05 + i * 0.1).toFixed(2)}s`,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-ibm-plex-mono), monospace',
                  fontSize: 12.5,
                  lineHeight: 1.6,
                  color: '#38BDF8',
                }}
              >
                {role.dates}
              </div>
              <div>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-bricolage), sans-serif',
                    fontWeight: 600,
                    fontSize: 19,
                    lineHeight: 1.3,
                    color: '#F1F5F9',
                  }}
                >
                  {role.title}
                </h3>
                <div style={{ marginTop: 4, fontSize: 15, lineHeight: 1.6, color: '#94A3B8' }}>{role.org}</div>
                {role.path && (
                  <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.7, color: '#CBD5E1' }}>{role.path}</div>
                )}
                {role.highlights && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14 }}>
                    {role.highlights.map((item) => (
                      <span
                        key={item}
                        style={{
                          fontSize: 12,
                          color: '#CBD5E1',
                          background: '#1E293B',
                          border: '1px solid #334155',
                          padding: '4px 9px',
                          borderRadius: 6,
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
