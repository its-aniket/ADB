import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { caseStudies, caseStudyPath } from '@/constants/caseStudies';
import { serviceFaqs } from '@/constants/faqs';
import { serviceArt } from '@/constants/serviceArt';
import { servicePath, type ServicePage } from '@/constants/servicePages';
import { serviceGroups, type ServiceGroup } from '@/constants/services';
import EnquireButton from '../EnquireButton';
import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';
import FaqSection from '../sections/FaqSection';
import styles from './ServiceDetailPage.module.css';

type ServiceDetailPageProps = {
  page: ServicePage;
  group: ServiceGroup;
};

export default function ServiceDetailPage({ page, group }: ServiceDetailPageProps) {
  const relatedStudies = caseStudies.filter(study => study.service === group.id);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className={`section-wrap ${styles.hero}`} aria-labelledby="service-heading">
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li aria-current="page">{group.title}</li>
            </ol>
          </nav>
          <div className={styles.heroCopy}>
            <p className="eyebrow">{group.title.toUpperCase()}</p>
            <h1 id="service-heading" className="heading-h2">
              {page.heading}<br /><em>{page.headingAccent}</em>
            </h1>
            <p className={styles.intro}>{group.intro}</p>
            <EnquireButton
              service={page.navLabel}
              label={page.enquireLabel}
              className={styles.enquire}
            />
          </div>
          <div className={styles.image}>
            <Image src={`/images/services/${group.id}-paper.webp`} alt={group.imageAlt} fill priority sizes="(max-width: 700px) 88vw, 48vw" />
          </div>
          <div className={styles.deliverables}>
            <h2>What you receive</h2>
            <ul>
              {group.deliverables.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className={`section-wrap ${styles.included}`} aria-labelledby="included-heading">
          <div className="section-heading">
            <h2 id="included-heading">What’s <em>included</em></h2>
          </div>
          <div className={styles.services}>
            {group.services.map(item => {
              const art = serviceArt[item.number];
              return (
                <article key={item.number} id={`service-${item.number}`} className={styles.service}>
                  <div>
                    <span className="eyebrow">{item.number}</span>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    {art && (
                      <Image
                        src={art.src}
                        alt={art.alt}
                        width={art.width}
                        height={art.height}
                        sizes="(max-width: 700px) 92vw, 40vw"
                        className={styles.serviceArt}
                      />
                    )}
                  </div>
                  <dl className={styles.points}>
                    {item.points.map(point => (
                      <div key={point.label}>
                        <dt>{point.label}</dt>
                        <dd>{point.text}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
        </section>

        {relatedStudies.length > 0 ? (
          <section className={`section-wrap ${styles.other}`} aria-labelledby="related-studies-heading">
            <div className="section-heading">
              <h2 id="related-studies-heading">Case studies</h2>
            </div>
            <ul>
              {relatedStudies.map(study => (
                <li key={study.slug}>
                  <Link className="text-link" href={caseStudyPath(study.slug)}>
                    {study.title} <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <FaqSection faqs={serviceFaqs[group.id]} />

        <section className={`section-wrap ${styles.other}`} aria-labelledby="other-services-heading">
          <div className="section-heading">
            <h2 id="other-services-heading">Other <em>services</em></h2>
          </div>
          <ul>
            {serviceGroups.filter(other => other.id !== group.id).map(other => (
              <li key={other.id}>
                <Link className="text-link" href={servicePath(other.id)}>
                  {other.title} <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
