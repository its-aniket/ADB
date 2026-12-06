import DesignScene from '@/components/scenes/DesignScene';
import styles from '@/components/scenes/scenes.module.css';

export default function DesignSceneDemoPage() {
  return (
    <main>
      <div className={styles.spacer} aria-hidden="true" />
      <DesignScene />
      <div className={styles.spacer} aria-hidden="true" />
    </main>
  );
}
