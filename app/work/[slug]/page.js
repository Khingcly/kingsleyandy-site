import { notFound } from 'next/navigation';
import { caseStudies, site } from '@/lib/content';
import CaseStudyPage from '@/components/CaseStudyPage';

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

function getCaseStudy(slug) {
  return caseStudies.find((cs) => cs.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};

  const title = `${cs.title} | ${site.name}`;
  const image = {
    url: `${site.url}/og/${cs.slug}.png`,
    width: 1200,
    height: 630,
    type: 'image/png',
    alt: title,
  };

  return {
    title: cs.title,
    description: cs.oneLiner,
    alternates: {
      canonical: `${site.url}/work/${cs.slug}`,
    },
    openGraph: {
      title,
      description: cs.oneLiner,
      url: `${site.url}/work/${cs.slug}`,
      siteName: site.name,
      locale: 'en_US',
      type: 'article',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: cs.oneLiner,
      images: [image],
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  return <CaseStudyPage cs={cs} />;
}
