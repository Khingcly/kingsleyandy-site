import { site } from '@/lib/content';
import HeroChaos from '@/components/HeroChaos';
import Ingestion from '@/components/Ingestion';
import Modeling from '@/components/Modeling';
import Experience from '@/components/Experience';
import Dashboard from '@/components/Dashboard';
import Resolution from '@/components/Resolution';
import MiniNav from '@/components/MiniNav';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.title,
  url: site.url,
  sameAs: [site.linkedin],
};

export default function Home() {
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />
      <HeroChaos />
      <Ingestion />
      <Modeling />
      <Experience />
      <Dashboard />
      <Resolution />
      <MiniNav />
    </div>
  );
}
