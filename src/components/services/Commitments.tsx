import { ArrowUpRight } from 'lucide-react';
import { servicesBenefits } from '@/constants/services';
import styles from './services.module.css';

export default function Commitments() {
  return (
    <section className={`section-wrap ${styles.commitmentsSection}`} aria-labelledby="commitments-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">WHAT YOU CAN COUNT ON</p>
          <h2 id="commitments-title">
            Clear responsibility. <em>No gaps.</em>
          </h2>
        </div>
      </div>

      <ol className={styles.benefitsList}>
        {servicesBenefits.map((benefit, index) => (
          <li key={benefit.label} className={styles.benefitItem}>
            <span className={styles.benefitNumber}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className={styles.benefitLabel}>{benefit.label}</h3>
              <p className={styles.benefitText}>{benefit.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="quality-note">
        <span>CONFIDENCE, DOCUMENTED.</span>
        <p>
          Site reports. Quality checklists. Material inspections.
          <br />
          Clear records that keep everyone on the same page.
        </p>
        <ArrowUpRight size={32} aria-hidden="true" />
      </div>
    </section>
  );
}
