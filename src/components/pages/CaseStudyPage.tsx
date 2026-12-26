import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { caseStudies, caseStudyImagePath, caseStudyPath, type CaseStudy, type CaseStudyImage } from '@/constants/caseStudies';
import { servicePages, servicePath } from '@/constants/servicePages';
import EnquireButton from '../EnquireButton';
import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';
import styles from './CaseStudyPage.module.css';

function StudyImage({ study, image }: { study: CaseStudy; image: CaseStudyImage }) {
  return (
    <Image
      src={caseStudyImagePath(study, image)}
      alt={image.alt}
      width={image.width}
      height={image.height}
      unoptimized
      className={styles.image}
    />
  );
}

function Breadcrumb({ study }: { study?: CaseStudy }) {
  return (
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        {study ? (
          <>
            <li><Link href="/case-studies">Case studies</Link></li>
            <li aria-current="page">{study.title}</li>
          </>
        ) : <li aria-current="page">Case studies</li>}
      </ol>
    </nav>
  );
}

export function CaseStudiesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className={`section-wrap ${styles.page}`}>
        <Breadcrumb />
        <h1 className="heading-h2">Case studies</h1>
        <p className={styles.summary}>SETU Design Concepts provides interior design, technical documentation, design and build, and project management consultancy. These office case studies show the scope of the studio’s work.</p>
        <div className={styles.cards}>
          {caseStudies.map(study => (
            <article key={study.slug} className={styles.card}>
              <figure className={styles.cardImage}>
                <StudyImage study={study} image={study.images[0]} />
                <figcaption>{study.images[0].caption}</figcaption>
              </figure>
              <div>
                <h2>{study.title}</h2>
                <p>{study.summary}</p>
                <Link className="text-link" href={caseStudyPath(study.slug)}>
                  Read case study <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <EnquireButton service="Interior design" label="Discuss your project" className={styles.enquire} />
      </main>
      <SiteFooter />
    </>
  );
}

export default function CaseStudyPage({ study }: { study: CaseStudy }) {
  const relatedService = servicePages.find(page => page.groupId === study.service);

  return (
    <>
      <SiteHeader />
      <main id="main" className={`section-wrap ${styles.page}`}>
        <Breadcrumb study={study} />
        <h1 className="heading-h2">{study.title}</h1>
        <p className={styles.summary}>{study.summary}</p>
        <div className={styles.detail}>
          <dl className={styles.facts}>
            <div><dt>Client</dt><dd>{study.client}</dd></div>
            <div><dt>Type</dt><dd>{study.type}</dd></div>
            <div><dt>SETU’s role</dt><dd>{study.role}</dd></div>
            <div>
              <dt>Scope</dt>
              <dd><ul>{study.scope.map(item => <li key={item}>{item}</li>)}</ul></dd>
            </div>
          </dl>
          <div className={styles.sections}>
            <section><h2>The brief</h2><p>{study.brief}</p></section>
            <section><h2>What SETU did</h2><p>{study.work}</p></section>
            <section><h2>What was delivered</h2><p>{study.delivered}</p></section>
          </div>
        </div>
        <section className={styles.gallerySection} aria-labelledby="gallery-heading">
          <h2 id="gallery-heading">Project gallery</h2>
          <div className={styles.gallery}>
            {study.images.map(image => (
              <figure key={image.file} style={{ maxWidth: Math.min(image.width, 540) }}>
                <StudyImage study={study} image={image} />
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className={styles.related} aria-labelledby="related-heading">
          <h2 id="related-heading">Related service</h2>
          <Link className="text-link" href={servicePath(study.service)}>
            {relatedService?.navLabel} <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <EnquireButton service={relatedService?.navLabel ?? ''} label="Discuss your project" className={styles.enquire} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
