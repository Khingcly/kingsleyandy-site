import { ImageResponse } from 'next/og';
import { caseStudies, site } from '@/lib/content';

// Social preview images for the case studies, exported as /og/<slug>.png.
// The .png name matters: a static host picks the content type from the extension.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ file: `${cs.slug}.png` }));
}

export async function GET(_request, { params }) {
  const { file } = await params;
  const cs = caseStudies.find((item) => `${item.slug}.png` === file);
  if (!cs) return new Response('Not found', { status: 404 });

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#0B1220',
          backgroundImage: 'linear-gradient(135deg, #05070D 0%, #0B1220 45%, #1E3A8A 100%)',
          borderBottom: '14px solid #2563EB',
        }}
      >
        <div style={{ display: 'flex', fontSize: 24, letterSpacing: 5, color: '#38BDF8' }}>
          {`CASE STUDY · ${cs.num} OF ${caseStudies.length}`}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 76,
            fontWeight: 500,
            lineHeight: 1.15,
            letterSpacing: -1,
            color: '#F1F5F9',
            maxWidth: 1000,
          }}
        >
          {cs.title}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 36, color: '#F1F5F9' }}>{site.name}</div>
          <div style={{ display: 'flex', fontSize: 24, color: '#94A3B8', marginTop: 8 }}>{site.title}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
