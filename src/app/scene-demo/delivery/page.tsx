import DeliveryScene from '@/components/scenes/DeliveryScene';
import styles from '@/components/scenes/scenes.module.css';

export default function DeliveryDemoPage() {
  return (
    <main>
      <div className={styles.spacer} aria-hidden="true" />
      <DeliveryScene />
      <div className={styles.spacer} aria-hidden="true" />
    </main>
  );
}
