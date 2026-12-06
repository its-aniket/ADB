import CoordinationScene from '@/components/scenes/CoordinationScene';
import styles from '@/components/scenes/scenes.module.css';

export default function CoordinationDemoPage() {
  return (
    <main>
      <div className={styles.spacer} aria-hidden="true" />
      <CoordinationScene />
      <div className={styles.spacer} aria-hidden="true" />
    </main>
  );
}
