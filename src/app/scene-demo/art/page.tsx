import CeilingServicesArt from '@/components/scenes/art/CeilingServicesArt';
import DeliveryArt from '@/components/scenes/art/DeliveryArt';
import ExplodedFloorsArt from '@/components/scenes/art/ExplodedFloorsArt';
import SitePlanArt from '@/components/scenes/art/SitePlanArt';
import styles from '@/components/scenes/art/art.module.css';

const DRAWINGS = [
  { name: 'Site plan', Art: SitePlanArt },
  { name: 'Exploded floors', Art: ExplodedFloorsArt },
  { name: 'Ceiling services', Art: CeilingServicesArt },
  { name: 'Delivery', Art: DeliveryArt },
] as const;

export default function ArtPreviewPage() {
  return (
    <main className={styles.preview} aria-label="Scene artwork preview">
      {DRAWINGS.map(({ name, Art }, index) => {
        const headingId = `drawing-${index + 1}`;

        return (
          <section key={name} className={styles.previewDrawing} aria-labelledby={headingId}>
            <h2 id={headingId} className={styles.previewHeading}>{name}</h2>
            <Art />
          </section>
        );
      })}
    </main>
  );
}
